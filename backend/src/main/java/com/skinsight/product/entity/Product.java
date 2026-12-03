package com.skinsight.product.entity;

import com.skinsight.ingredient.entity.Ingredient;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Product {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String brand;

    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "catalog_visible", nullable = false)
    private boolean catalogVisible;

    @Column(name = "verified_inci", nullable = false)
    private boolean verifiedInci;

    @Column(name = "inci_source_url")
    private String inciSourceUrl;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @OrderBy("position ASC")
    @Builder.Default
    private List<ProductIngredient> productIngredients = new ArrayList<>();
}
