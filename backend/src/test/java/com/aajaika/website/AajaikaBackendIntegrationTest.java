package com.aajaika.website;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AajaikaBackendIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void publicEnquiryValidationAndCreation() throws Exception {
        String invalidPayload = """
                {
                  "name": "",
                  "email": "not-an-email",
                  "businessType": "Hotel",
                  "enquiryType": "Product demo",
                  "message": "Short",
                  "consent": false
                }
                """;

        mockMvc.perform(post("/api/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.consent").exists());

        String validPayload = """
                {
                  "name": "Aarav Mehta",
                  "businessName": "Meridian Hotel",
                  "email": "aarav@meridianhotel.example",
                  "phone": "+91 98765 43210",
                  "businessType": "Hotel",
                  "enquiryType": "Product demo",
                  "message": "Looking for a live demo for our 24-room property and restaurant.",
                  "consent": true
                }
                """;

        mockMvc.perform(post("/api/public/enquiries")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.ok").value(true))
                .andExpect(jsonPath("$.referenceId").isNotEmpty());
    }

    @Test
    void adminProtectedRoutesAndReleasePublishing() throws Exception {
        // Admin endpoint rejects unauthenticated requests
        mockMvc.perform(get("/api/admin/enquiries"))
                .andExpect(status().isForbidden());

        // Public latest release returns seeded v2.4.0
        mockMvc.perform(get("/api/public/releases/latest").param("platform", "windows"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.version").value("2.4.0"));

        // Login with seeded test admin
        String loginPayload = """
                {
                  "email": "admin@aajaika.com",
                  "password": "TestAdminPassword123!"
                }
                """;

        MvcResult loginResult = mockMvc.perform(post("/api/admin/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();

        JsonNode loginJson = objectMapper.readTree(loginResult.getResponse().getContentAsString());
        String token = loginJson.get("token").asText();

        // Admin can list enquiries
        mockMvc.perform(get("/api/admin/enquiries")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content").isArray());

        // Admin can publish a new latest release
        String publishPayload = """
                {
                  "platform": "windows",
                  "productName": "Aajaika Desktop",
                  "version": "2.5.0",
                  "installerFileName": "Aajaika-Setup-2.5.0.exe",
                  "downloadUrl": "https://downloads.aajaika.com/windows/Aajaika-Setup-2.5.0.exe",
                  "fileSize": "86.1 MB",
                  "sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
                  "releaseDate": "2026-12-28",
                  "releaseNotes": "Added new shift closing summary.",
                  "latest": true
                }
                """;

        mockMvc.perform(post("/api/admin/releases")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(publishPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.version").value("2.5.0"));

        // Public latest release now reflects v2.5.0
        mockMvc.perform(get("/api/public/releases/latest").param("platform", "windows"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.version").value("2.5.0"));
    }
}
