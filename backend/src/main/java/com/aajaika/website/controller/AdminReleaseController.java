package com.aajaika.website.controller;

import com.aajaika.website.dto.PublishReleaseRequest;
import com.aajaika.website.dto.UpdateReleaseRequest;
import com.aajaika.website.entity.AuditLog;
import com.aajaika.website.entity.Release;
import com.aajaika.website.repository.AuditLogRepository;
import com.aajaika.website.repository.ReleaseRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/admin/releases")
public class AdminReleaseController {

    private final ReleaseRepository releaseRepository;
    private final AuditLogRepository auditLogRepository;

    public AdminReleaseController(
            ReleaseRepository releaseRepository,
            AuditLogRepository auditLogRepository
    ) {
        this.releaseRepository = releaseRepository;
        this.auditLogRepository = auditLogRepository;
    }

    @GetMapping
    public List<Release> listAllReleases() {
        return releaseRepository.findAllByOrderByReleaseDateDesc();
    }

    @PostMapping
    @Transactional
    public ResponseEntity<Release> publishRelease(
            @Valid @RequestBody PublishReleaseRequest request,
            Authentication authentication
    ) {
        if (request.latest()) {
            List<Release> existing = releaseRepository.findAllByPlatformIgnoreCaseOrderByReleaseDateDesc(
                    request.platform().trim()
            );
            for (Release r : existing) {
                if (r.isLatest()) {
                    r.setLatest(false);
                }
            }
            releaseRepository.saveAll(existing);
        }

        Release release = new Release();
        release.setPlatform(request.platform().trim().toLowerCase());
        release.setProductName(request.productName().trim());
        release.setVersion(request.version().trim());
        release.setInstallerFileName(request.installerFileName().trim());
        release.setDownloadUrl(request.downloadUrl().trim());
        release.setFileSize(request.fileSize().trim());
        release.setSha256(request.sha256().trim().toLowerCase());
        release.setReleaseDate(request.releaseDate());
        release.setReleaseNotes(request.releaseNotes().trim());
        release.setLatest(request.latest());

        Release saved = releaseRepository.save(release);

        AuditLog log = new AuditLog();
        log.setActorEmail(authentication.getName());
        log.setAction("PUBLISH_RELEASE");
        log.setTargetType("RELEASE");
        log.setTargetId(String.valueOf(saved.getId()));
        log.setDetails("Published " + saved.getPlatform() + " v" + saved.getVersion());
        auditLogRepository.save(log);

        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PatchMapping("/{id}")
    @Transactional
    public Release updateRelease(
            @PathVariable Long id,
            @Valid @RequestBody UpdateReleaseRequest request,
            Authentication authentication
    ) {
        Release release = releaseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Release not found"));

        if (request.productName() != null) release.setProductName(request.productName().trim());
        if (request.version() != null) release.setVersion(request.version().trim());
        if (request.installerFileName() != null) release.setInstallerFileName(request.installerFileName().trim());
        if (request.downloadUrl() != null) release.setDownloadUrl(request.downloadUrl().trim());
        if (request.fileSize() != null) release.setFileSize(request.fileSize().trim());
        if (request.sha256() != null) release.setSha256(request.sha256().trim().toLowerCase());
        if (request.releaseDate() != null) release.setReleaseDate(request.releaseDate());
        if (request.releaseNotes() != null) release.setReleaseNotes(request.releaseNotes().trim());
        if (Boolean.TRUE.equals(request.latest())) {
            List<Release> samePlatform = releaseRepository.findAllByPlatformIgnoreCaseOrderByReleaseDateDesc(
                    release.getPlatform()
            );
            for (Release r : samePlatform) {
                if (!r.getId().equals(release.getId()) && r.isLatest()) {
                    r.setLatest(false);
                }
            }
            releaseRepository.saveAll(samePlatform);
            release.setLatest(true);
        } else if (Boolean.FALSE.equals(request.latest())) {
            release.setLatest(false);
        }

        Release saved = releaseRepository.save(release);

        AuditLog log = new AuditLog();
        log.setActorEmail(authentication.getName());
        log.setAction("UPDATE_RELEASE");
        log.setTargetType("RELEASE");
        log.setTargetId(String.valueOf(saved.getId()));
        log.setDetails("Updated release v" + saved.getVersion());
        auditLogRepository.save(log);

        return saved;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteRelease(@PathVariable Long id, Authentication authentication) {
        Release release = releaseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Release not found"));
        releaseRepository.delete(release);

        AuditLog log = new AuditLog();
        log.setActorEmail(authentication.getName());
        log.setAction("DELETE_RELEASE");
        log.setTargetType("RELEASE");
        log.setTargetId(String.valueOf(id));
        log.setDetails("Deleted release " + release.getPlatform() + " v" + release.getVersion());
        auditLogRepository.save(log);
    }
}
