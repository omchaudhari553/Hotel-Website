package com.aajaika.website.controller;

import com.aajaika.website.dto.CreateEnquiryRequest;
import com.aajaika.website.dto.CreateEnquiryResponse;
import com.aajaika.website.entity.Enquiry;
import com.aajaika.website.entity.Release;
import com.aajaika.website.repository.EnquiryRepository;
import com.aajaika.website.repository.ReleaseRepository;
import com.aajaika.website.service.RateLimitService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final EnquiryRepository enquiryRepository;
    private final ReleaseRepository releaseRepository;
    private final RateLimitService rateLimitService;
    private final int enquiryPerMinute;

    public PublicController(
            EnquiryRepository enquiryRepository,
            ReleaseRepository releaseRepository,
            RateLimitService rateLimitService,
            @Value("${app.rate-limit.enquiry-per-minute:10}") int enquiryPerMinute
    ) {
        this.enquiryRepository = enquiryRepository;
        this.releaseRepository = releaseRepository;
        this.rateLimitService = rateLimitService;
        this.enquiryPerMinute = enquiryPerMinute;
    }

    @PostMapping("/enquiries")
    public ResponseEntity<CreateEnquiryResponse> submitEnquiry(
            @Valid @RequestBody CreateEnquiryRequest request,
            HttpServletRequest httpRequest
    ) {
        String clientIp = httpRequest.getRemoteAddr();
        if (!rateLimitService.tryConsume("enquiry:" + clientIp, enquiryPerMinute)) {
            throw new ResponseStatusException(
                    HttpStatus.TOO_MANY_REQUESTS,
                    "Too many enquiry requests. Please wait a moment and try again."
            );
        }

        String referenceId = "AJK-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();

        Enquiry entity = new Enquiry();
        entity.setReferenceId(referenceId);
        entity.setName(request.name().trim());
        entity.setBusinessName(request.businessName() != null ? request.businessName().trim() : "");
        entity.setEmail(request.email().trim().toLowerCase());
        entity.setPhone(request.phone() != null ? request.phone().trim() : "");
        entity.setBusinessType(request.businessType().trim());
        entity.setEnquiryType(request.enquiryType().trim());
        entity.setMessage(request.message().trim());
        entity.setConsent(request.consent());

        enquiryRepository.save(entity);
        return ResponseEntity.status(HttpStatus.CREATED).body(new CreateEnquiryResponse(true, referenceId));
    }

    @GetMapping("/releases/latest")
    public Release getLatestRelease(@RequestParam(defaultValue = "windows") String platform) {
        return releaseRepository
                .findFirstByPlatformIgnoreCaseAndLatestTrueOrderByReleaseDateDesc(platform)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "No published release found for platform: " + platform
                ));
    }

    @GetMapping("/releases")
    public List<Release> listReleases(@RequestParam(required = false) String platform) {
        if (platform != null && !platform.isBlank()) {
            return releaseRepository.findAllByPlatformIgnoreCaseOrderByReleaseDateDesc(platform);
        }
        return releaseRepository.findAllByOrderByReleaseDateDesc();
    }
}
