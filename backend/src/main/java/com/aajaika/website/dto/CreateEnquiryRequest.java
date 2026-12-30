package com.aajaika.website.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateEnquiryRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 120)
        String name,

        @Size(max = 160)
        String businessName,

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        @Size(max = 180)
        String email,

        @Size(max = 32)
        String phone,

        @NotBlank(message = "Business type is required")
        @Size(max = 60)
        String businessType,

        @NotBlank(message = "Enquiry type is required")
        @Size(max = 60)
        String enquiryType,

        @NotBlank(message = "Message is required")
        @Size(min = 10, max = 3000, message = "Message must be between 10 and 3000 characters")
        String message,

        @AssertTrue(message = "Privacy consent is required")
        boolean consent
) {}
