package com.aajaika.website.dto;

import com.aajaika.website.entity.EnquiryStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UpdateEnquiryRequest(
        @NotNull(message = "Status is required")
        EnquiryStatus status,

        @Size(max = 2000)
        String adminNotes
) {}
