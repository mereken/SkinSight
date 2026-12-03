package com.skinsight.chat;

import com.skinsight.analysis.engine.RuleEngineService;
import com.skinsight.compatibility.service.CompatibilityService;
import com.skinsight.ingredient.entity.IngredientFlag.FlagType;
import com.skinsight.product.entity.Product;
import com.skinsight.product.repository.ProductRepository;
import com.skinsight.user.entity.User;
import com.skinsight.user.entity.UserProfile;
import com.skinsight.user.repository.UserProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.stream.Collectors;
import static com.skinsight.chat.CatalogChat.*;

@Service
@RequiredArgsConstructor
public class CatalogRetrieval {
    private final ProductRepository products;
    private final UserProfileRepository profiles;
    private final RuleEngineService rules;
    private final CompatibilityService compatibility;
    private static final Map<String, List<String>> CATEGORIES = Map.of(
            "MOISTURIZER", List.of("крем", "увлажнител", "moisturizer", "moisturiser"),
            "CLEANSER", List.of("умывал", "очищен", "cleanser"),
            "TONER", List.of("тонер", "тоник", "toner"),
            "SERUM", List.of("сыворот", "serum"),
            "SUNSCREEN", List.of("санскрин", "солнцезащит", "spf", "sunscreen"));

    private Source source(Product p, UserProfile profile) {
        var analysis = rules.evaluate(p, profile);
        return new Source(p.getId(), p.getName(), p.getBrand(), p.getCategory(), p.getInciSourceUrl(),
                analysis.getSafetyScore(), analysis.getFlaggedIngredients().stream().anyMatch(f -> f.getFlag() == FlagType.AVOID),
                analysis.getTopRisks(), analysis.getFlaggedIngredients().stream()
                        .map(f -> f.getFlag() + ": " + f.getExplanation()).toList(),
                p.getProductIngredients().stream().map(i -> i.getIngredient().getInciName()).toList());
    }

    private static int relevance(Product p, String query) {
        String name = p.getName().toLowerCase(Locale.ROOT);
        String brand = Objects.toString(p.getBrand(), "").toLowerCase(Locale.ROOT);
        int score = query.contains(name) ? 100 : 0;
        if (CATEGORIES.getOrDefault(p.getCategory(), List.of()).stream().anyMatch(query::contains)) score += 5;
        if (!brand.isBlank() && query.contains(brand)) score += 8;
        for (String token : new HashSet<>(Arrays.asList(query.split("[^\\p{L}\\p{N}]+")))) {
            if (token.length() < 3 || Set.of("the","and","for","with","skin","что","для").contains(token)) continue;
            if (name.contains(token)) score += 3;
            else if (p.getProductIngredients().stream().anyMatch(i ->
                    i.getIngredient().getInciName().toLowerCase(Locale.ROOT).equals(token))) score++;
        }
        return score;
    }

    @Transactional(readOnly=true)
    public Answer retrieve(Question q, User user) {
        var profile = profiles.findByUserId(user.getId()).orElseGet(UserProfile::new);
        String query = q.message().toLowerCase(Locale.ROOT);
        boolean ru = query.matches("(?s).*[а-яё].*");
        boolean night = query.matches("(?s).*(вечер|ночн|night|evening).*");
        boolean routine = night || query.matches("(?s).*(утр|routine|рутин|morning).*");
        var catalog = products.chatCatalog();
        var matches = new ArrayList<Source>();
        var ids = q.selectedIds();
        if (!ids.isEmpty()) {
            catalog.stream().filter(p -> ids.contains(p.getId())).map(p -> source(p, profile)).forEach(matches::add);
        } else if (routine) {
            var steps = night ? List.of("CLEANSER","MOISTURIZER") : List.of("CLEANSER","MOISTURIZER","SUNSCREEN");
            for (String step : steps) {
                catalog.stream().filter(p -> step.equals(p.getCategory())).map(p -> source(p,profile))
                        .filter(s -> !s.avoid()).max(Comparator.comparingInt(Source::score)).ifPresent(matches::add);
            }
        } else {
            var ranked = catalog.stream().map(p -> Map.entry(p,relevance(p,query))).filter(e -> e.getValue()>0)
                    .sorted(Map.Entry.<Product,Integer>comparingByValue().reversed()).toList();
            if (ranked.isEmpty()) {
                catalog.stream().filter(p -> q.previousIds().contains(p.getId())).map(p -> source(p,profile)).forEach(matches::add);
            } else {
                int threshold = ranked.size() == 1 ? ranked.get(0).getValue() : ranked.get(1).getValue();
                ranked.stream().filter(e -> e.getValue() >= threshold)
                        .map(e -> Map.entry(source(e.getKey(),profile), e.getValue()))
                        .sorted(Comparator.<Map.Entry<Source,Integer>>comparingInt(Map.Entry::getValue).reversed()
                                .thenComparing(e -> e.getKey().avoid())
                                .thenComparing(e -> e.getKey().score(), Comparator.reverseOrder()))
                        .limit(2).map(Map.Entry::getKey).forEach(matches::add);
            }
        }
        if (matches.isEmpty()) return new Answer(ru ? "Уточни название средства или выбери товары для сравнения." :
                "Name a catalog product or select products to compare.", List.of());
        boolean steps = routine && ids.isEmpty();
        if (!steps) matches.sort(Comparator.comparing(Source::avoid).thenComparing(Comparator.comparingInt(Source::score).reversed()));
        String heading;
        if (steps) heading = night ? (ru ? "Базовая вечерняя рутина" : "Basic evening routine") :
                (ru ? "Базовая утренняя рутина" : "Basic morning routine");
        else if (matches.size() > 1 && matches.get(0).score() == matches.get(1).score() && matches.get(0).avoid() == matches.get(1).avoid())
            heading = ru ? "У первых двух средств одинаковая оценка по правилам профиля." : "The first two products have the same profile score.";
        else heading = ru ? "Сравнение по правилам твоего профиля" : "Catalog matches ranked for your profile";
        String details = matches.stream().map(s -> {
            String risk = s.avoid() ? (ru ? " · есть пометка AVOID" : " · flagged AVOID") : "";
            if (!s.risks().isEmpty()) risk += " (" + String.join(", ", s.risks()) + ")";
            String category = ru ? Map.of("CLEANSER","Очищение","MOISTURIZER","Увлажнение","SUNSCREEN","Защита от солнца").getOrDefault(s.category(),s.category()) : s.category();
            return (steps ? category + " — " : "") + s.brand() + " " + s.name() + " · " + s.score() + "/100" + risk;
        }).collect(Collectors.joining("\n"));
        String note = profile.getSkinType()==null ? (ru ? "\nЗаполни тип кожи в профиле для персональной оценки." :
                "\nSet your skin type in your profile for a personalized score.") : "";
        if (matches.size() >= 2 && (steps || query.matches("(?s).*(вместе|совмест|сочета|combine|together|compatib).*"))) {
            var conflicts = compatibility.check(matches.stream().map(Source::id).toList()).getConflicts();
            if (conflicts.isEmpty()) {
                note += ru ? "\nВ каталоге нет известных конфликтов для этого набора." :
                        "\nThe catalog has no recorded conflicts for this set.";
            } else {
                String pairs = conflicts.stream().limit(3).map(c -> c.getIngredientA() + " + " + c.getIngredientB())
                        .collect(Collectors.joining(", "));
                note += (ru ? "\nКаталог помечает сочетания: " : "\nIngredient combinations flagged by the catalog: ") + pairs;
            }
        }
        return new Answer(heading + "\n" + details + note, matches);
    }
}
