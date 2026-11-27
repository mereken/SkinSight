package com.skinsight.compatibility.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class SaferSwapResult {
    private Long originalProductId;
    private String originalProductName;
    private List<Alternative> alternatives;

    @Data
    @Builder
    public static class Alternative {
        private Long productId;
        private String name;
        private String brand;
        private String category;
        private String imageUrl;
        private int matchScore;
        private String badge;
    }
}
