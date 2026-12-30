package com.aajaika.website.controller;

import com.aajaika.website.entity.AdminUser;
import com.aajaika.website.entity.AuditLog;
import com.aajaika.website.repository.AdminUserRepository;
import com.aajaika.website.repository.AuditLogRepository;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/admin")
public class AdminUserController {

    private static final Set<String> ALLOWED_ROLES = Set.of("SUPER_ADMIN", "ADMIN", "EDITOR");

    private final AdminUserRepository adminUserRepository;
    private final AuditLogRepository auditLogRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserController(
            AdminUserRepository adminUserRepository,
            AuditLogRepository auditLogRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.adminUserRepository = adminUserRepository;
        this.auditLogRepository = auditLogRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public record AdminUserView(
            Long id,
            String fullName,
            String email,
            String role,
            boolean active,
            Instant createdAt
    ) {}

    public record CreateAdminUserRequest(
            String fullName,
            String email,
            String password,
            String role
    ) {}

    @GetMapping("/users")
    public List<AdminUserView> listUsers() {
        return adminUserRepository.findAll(Sort.by(Sort.Direction.ASC, "id")).stream()
                .map(u -> new AdminUserView(
                        u.getId(),
                        u.getFullName() != null ? u.getFullName() : "Admin",
                        u.getEmail(),
                        u.getRole(),
                        u.isActive(),
                        u.getCreatedAt()
                ))
                .toList();
    }

    @PostMapping("/users")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminUserView createUser(@RequestBody CreateAdminUserRequest req, Authentication auth) {
        if (req.email() == null || req.email().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email is required");
        }
        if (req.password() == null || req.password().length() < 8) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password must be at least 8 characters");
        }
        String normalizedEmail = req.email().trim().toLowerCase();
        if (adminUserRepository.findByEmailIgnoreCase(normalizedEmail).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An admin with this email already exists");
        }
        String role = req.role() != null ? req.role().trim().toUpperCase() : "EDITOR";
        if (!ALLOWED_ROLES.contains(role)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role: " + role);
        }

        AdminUser user = new AdminUser();
        user.setFullName(req.fullName() != null && !req.fullName().isBlank() ? req.fullName().trim() : "Admin");
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(role);
        user.setActive(true);
        AdminUser saved = adminUserRepository.save(user);

        AuditLog log = new AuditLog();
        log.setActorEmail(auth != null ? auth.getName() : "system");
        log.setAction("CREATE_ADMIN_USER");
        log.setTargetType("ADMIN_USER");
        log.setTargetId(String.valueOf(saved.getId()));
        log.setDetails("Created " + saved.getRole() + " user: " + saved.getEmail());
        auditLogRepository.save(log);

        return new AdminUserView(
                saved.getId(),
                saved.getFullName(),
                saved.getEmail(),
                saved.getRole(),
                saved.isActive(),
                saved.getCreatedAt()
        );
    }

    @PatchMapping("/users/{id}/toggle-active")
    public AdminUserView toggleActive(@PathVariable Long id, Authentication auth) {
        AdminUser user = adminUserRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        if (auth != null && user.getEmail().equalsIgnoreCase(auth.getName())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You cannot disable your own account");
        }
        user.setActive(!user.isActive());
        AdminUser saved = adminUserRepository.save(user);

        AuditLog log = new AuditLog();
        log.setActorEmail(auth != null ? auth.getName() : "system");
        log.setAction(saved.isActive() ? "ENABLE_ADMIN_USER" : "DISABLE_ADMIN_USER");
        log.setTargetType("ADMIN_USER");
        log.setTargetId(String.valueOf(saved.getId()));
        log.setDetails((saved.isActive() ? "Enabled " : "Disabled ") + saved.getEmail());
        auditLogRepository.save(log);

        return new AdminUserView(
                saved.getId(),
                saved.getFullName(),
                saved.getEmail(),
                saved.getRole(),
                saved.isActive(),
                saved.getCreatedAt()
        );
    }

    @DeleteMapping("/users/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteUser(@PathVariable Long id, Authentication auth) {
        AdminUser user = adminUserRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        if (auth != null && user.getEmail().equalsIgnoreCase(auth.getName())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You cannot delete your own account");
        }
        adminUserRepository.delete(user);

        AuditLog log = new AuditLog();
        log.setActorEmail(auth != null ? auth.getName() : "system");
        log.setAction("DELETE_ADMIN_USER");
        log.setTargetType("ADMIN_USER");
        log.setTargetId(String.valueOf(id));
        log.setDetails("Deleted user: " + user.getEmail());
        auditLogRepository.save(log);
    }

    @GetMapping("/audit-logs")
    public List<AuditLog> listAuditLogs() {
        return auditLogRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }
}
