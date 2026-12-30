package com.aajaika.website.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record UpdateReleaseRequest(
        @Size(max = 100) String productName,
        @Size(max = 32) String version,
        @Size(max = 160) String installerFileName,
        @Size(max = 500) String downloadUrl,
        @Size(max = 32) String fileSize,
        @Pattern(regexp = "^[a-fA-F0-9]{64}$", message = "SHA-256 must be a 64-character hex string") String sha256,
        LocalDate releaseDate,
        String releaseNotes,
        Boolean latest
) {}
