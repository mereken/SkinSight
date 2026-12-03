package com.skinsight.user.dto;

import com.skinsight.user.entity.UserProfile.SkinType;
import lombok.Data;

import java.util.List;

public class UserDto {

    @Data
    public static class ProfileUpdateRequest {
        private SkinType skinType;
        private List<String> skinConditions;
        private List<String> allergens;
        private String gender;
        private String ageRange;
        private String referralSource;
    }

    @Data
    public static class ProfileResponse {
        private Long userId;
        private String email;
        private SkinType skinType;
        private List<String> skinConditions;
        private List<String> allergens;
        private String gender;
        private String ageRange;
        private String referralSource;
    }
}
