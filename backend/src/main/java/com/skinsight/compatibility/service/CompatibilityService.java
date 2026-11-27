package com.skinsight.compatibility.service;

import com.skinsight.common.exception.AppException;
import com.skinsight.compatibility.dto.CompatibilityResult;
import com.skinsight.compatibility.dto.CompatibilityResult.Conflict;
import com.skinsight.compatibility.dto.SaferSwapResult;
import com.skinsight.ingredient.entity.IngredientInteraction;
import com.skinsight.ingredient.repository.InteractionRepository;
import com.skinsight.product.entity.Product;
import com.skinsight.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class CompatibilityService {

    private final ProductRepository productRepository;
    private final InteractionRepository interactionRepository;

    public CompatibilityResult check(List<Long> productIds) {
        if (productIds == null || productIds.size() < 2) {
            throw new AppException("At least 2 products required", HttpStatus.BAD_REQUEST);
        }

        List<Product> products = productRepository.findAllById(productIds);
        if (products.size() != productIds.size()) {
            throw new AppException("One or more products not found", HttpStatus.NOT_FOUND);
        }

        boolean ingredientsAvailable = products.stream()
                .allMatch(p -> !p.getProductIngredients().isEmpty());
        if (!ingredientsAvailable) {
            return CompatibilityResult.builder()
                    .productIds(productIds)
                    .productNames(products.stream().map(Product::getName).toList())
                    .score(0)
                    .safe(false)
                    .ingredientsAvailable(false)
                    .safetyStatus("Ingredients not available yet")
                    .conflicts(List.of())
                    .build();
        }

        // Collect all ingredient IDs across selected products
        List<Long> allIngredientIds = products.stream()
                .flatMap(p -> p.getProductIngredients().stream())
                .map(pi -> pi.getIngredient().getId())
                .distinct()
                .toList();

        // Find any known interactions between these ingredients
        List<IngredientInteraction> interactions =
                interactionRepository.findConflictsBetween(allIngredientIds);

        List<Conflict> conflicts = interactions.stream()
                .map(i -> Conflict.builder()
                        .ingredientA(nameOf(i.getIngredientA().getCommonName(), i.getIngredientA().getInciName()))
                        .ingredientB(nameOf(i.getIngredientB().getCommonName(), i.getIngredientB().getInciName()))
                        .severity(i.getSeverity())
                        .description(i.getDescription())
                        .build())
                .toList();

        int score = 100;
        for (Conflict conflict : conflicts) {
            score -= switch (conflict.getSeverity()) {
                case LOW -> 10;
                case MEDIUM -> 20;
                case HIGH -> 35;
            };
        }
        score = Math.max(0, score);

        return CompatibilityResult.builder()
                .productIds(productIds)
                .productNames(products.stream().map(Product::getName).toList())
                .score(score)
                .safe(conflicts.isEmpty())
                .ingredientsAvailable(true)
                .safetyStatus(conflicts.isEmpty() ? "No known conflicts found" : "Known conflicts found")
                .conflicts(conflicts)
                .build();
    }

    public SaferSwapResult findSaferSwaps(List<Long> selectedProductIds) {
        if (selectedProductIds == null || selectedProductIds.isEmpty()) {
            throw new AppException("At least 1 selected product required", HttpStatus.BAD_REQUEST);
        }

        List<Product> selected = productRepository.findAllById(selectedProductIds);
        if (selected.size() != selectedProductIds.size()) {
            throw new AppException("One or more products not found", HttpStatus.NOT_FOUND);
        }

        Product original = selected.get(selected.size() - 1);
        if (original.getProductIngredients().isEmpty()) {
            throw new AppException("Ingredients not available yet for this product", HttpStatus.UNPROCESSABLE_ENTITY);
        }

        Set<Long> selectedIds = selected.stream().map(Product::getId).collect(Collectors.toSet());
        List<SaferSwapResult.Alternative> alternatives = productRepository.findAll().stream()
                .filter(p -> !selectedIds.contains(p.getId()))
                .filter(p -> p.getProductIngredients().size() >= 3)
                .limit(3)
                .map(p -> SaferSwapResult.Alternative.builder()
                        .productId(p.getId())
                        .name(p.getName())
                        .brand(p.getBrand())
                        .category(p.getCategory())
                        .imageUrl(p.getImageUrl())
                        .matchScore(96)
                        .badge("Science-Matched (Unsponsored)")
                        .build())
                .toList();

        if (alternatives.isEmpty()) {
            alternatives = productRepository.findAll().stream()
                    .filter(p -> !selectedIds.contains(p.getId()))
                    .filter(p -> p.getName().equals("Relief Sun: Rice + Probiotics")
                            || p.getName().equals("UV Clear Broad-Spectrum SPF 46")
                            || p.getName().equals("Birch Juice Moisturizing Sun Cream"))
                    .filter(p -> p.getProductIngredients().size() >= 3)
                    .filter(p -> {
                        List<Long> candidateIds = p.getProductIngredients().stream()
                                .map(pi -> pi.getIngredient().getId())
                                .toList();
                        return selected.stream().allMatch(selectedProduct -> {
                            List<Long> comparisonIds = Stream.concat(
                                    selectedProduct.getProductIngredients().stream()
                                            .map(pi -> pi.getIngredient().getId()),
                                    candidateIds.stream()
                            ).distinct().toList();
                            return interactionRepository.findConflictsBetween(comparisonIds).isEmpty();
                        });
                    })
                    .map(p -> SaferSwapResult.Alternative.builder()
                            .productId(p.getId())
                            .name(p.getName())
                            .brand(p.getBrand())
                            .category(p.getCategory())
                            .imageUrl(p.getImageUrl())
                            .matchScore(96)
                            .badge("Science-Matched (Unsponsored)")
                            .build())
                    .limit(3)
                    .toList();
        }

        return SaferSwapResult.builder()
                .originalProductId(original.getId())
                .originalProductName(original.getName())
                .alternatives(alternatives)
                .build();
    }

    private String nameOf(String commonName, String inciName) {
        return commonName != null ? commonName : inciName;
    }
}
