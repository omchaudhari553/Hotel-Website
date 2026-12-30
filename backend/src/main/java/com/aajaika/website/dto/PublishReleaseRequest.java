package com.aajaika.website.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record PublishReleaseRequest(
        @NotBlank @Size(max = 32) String platform,
        @NotBlank @Size(max = 100) String productName,
        @NotBlank @Size(max = 32) String version,
        @NotBlank @Size(max = 160) String installerFileName,
        @NotBlank @Size(max = 500) String downloadUrl,
        @NotBlank @Size(max = 32) String fileSize,
        @NotBlank @Pattern(regexp = "^[a-fA-F0-9]{64}$", message = "SHA-256 must be a 64-character hex string") String sha256,
        @NotNull LocalDate releaseDate,
        @NotBlank String releaseNotes,
        boolean latest
) {}
