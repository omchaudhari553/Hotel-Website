package com.aajaika.website.controller;

import com.aajaika.website.dto.UpdateEnquiryRequest;
import com.aajaika.website.entity.AuditLog;
import com.aajaika.website.entity.Enquiry;
import com.aajaika.website.entity.EnquiryStatus;
import com.aajaika.website.repository.AuditLogRepository;
import com.aajaika.website.repository.EnquiryRepository;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin/enquiries")
public class AdminEnquiryController {

    private final EnquiryRepository enquiryRepository;
    private final AuditLogRepository auditLogRepository;

    public AdminEnquiryController(
            EnquiryRepository enquiryRepository,
            AuditLogRepository auditLogRepository
    ) {
        this.enquiryRepository = enquiryRepository;
        this.auditLogRepository = auditLogRepository;
    }

    @GetMapping
    public Page<Enquiry> listEnquiries(
            @RequestParam(required = false) EnquiryStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        int safeSize = Math.min(Math.max(size, 1), 100);
        PageRequest pageable = PageRequest.of(
                Math.max(page, 0),
                safeSize,
                Sort.by(Sort.Direction.DESC, "createdAt")
        );
        if (status != null) {
            return enquiryRepository.findByStatus(status, pageable);
        }
        return enquiryRepository.findAll(pageable);
    }

    @PatchMapping("/{id}")
    public Enquiry updateEnquiry(
            @PathVariable Long id,
            @Valid @RequestBody UpdateEnquiryRequest request,
            Authentication authentication
    ) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enquiry not found"));

        enquiry.setStatus(request.status());
        if (request.adminNotes() != null) {
            enquiry.setAdminNotes(request.adminNotes().trim());
        }
        Enquiry saved = enquiryRepository.save(enquiry);

        AuditLog log = new AuditLog();
        log.setActorEmail(authentication.getName());
        log.setAction("UPDATE_ENQUIRY_STATUS");
        log.setTargetType("ENQUIRY");
        log.setTargetId(String.valueOf(saved.getId()));
        log.setDetails("Status updated to " + saved.getStatus());
        auditLogRepository.save(log);

        return saved;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteEnquiry(@PathVariable Long id, Authentication authentication) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enquiry not found"));
        enquiryRepository.delete(enquiry);

        AuditLog log = new AuditLog();
        log.setActorEmail(authentication.getName());
        log.setAction("DELETE_ENQUIRY");
        log.setTargetType("ENQUIRY");
        log.setTargetId(String.valueOf(id));
        log.setDetails("Deleted enquiry " + enquiry.getReferenceId());
        auditLogRepository.save(log);
    }
}
