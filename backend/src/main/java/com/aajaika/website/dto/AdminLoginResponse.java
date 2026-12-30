package com.aajaika.website.dto;

public record AdminLoginResponse(
        String token,
        String email,
        String role,
        String fullName
) {}
