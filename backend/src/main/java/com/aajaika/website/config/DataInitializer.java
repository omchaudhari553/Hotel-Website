package com.aajaika.website.config;

import com.aajaika.website.entity.AdminUser;
import com.aajaika.website.entity.Release;
import com.aajaika.website.repository.AdminUserRepository;
import com.aajaika.website.repository.ReleaseRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ReleaseRepository releaseRepository;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final String seedEmail;
    private final String seedPassword;

    public DataInitializer(
            ReleaseRepository releaseRepository,
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.admin.seed-email:}") String seedEmail,
            @Value("${app.admin.seed-password:}") String seedPassword
    ) {
        this.releaseRepository = releaseRepository;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedEmail = seedEmail;
        this.seedPassword = seedPassword;
    }

    @Override
    public void run(String... args) {
        if (releaseRepository.count() == 0) {
            Release initial = new Release();
            initial.setPlatform("windows");
            initial.setProductName("Aajaika Desktop");
            initial.setVersion("2.4.0");
            initial.setInstallerFileName("Aajaika-Setup-2.4.0.exe");
            initial.setDownloadUrl("https://downloads.aajaika.com/windows/Aajaika-Setup-2.4.0.exe");
            initial.setFileSize("84.6 MB");
            initial.setSha256("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
            initial.setReleaseDate(LocalDate.of(2026, 11, 18));
            initial.setReleaseNotes(
                    "Improved thermal receipt formatting for 80mm ESC/POS printers.\n" +
                    "Faster barcode item lookup inside the billing desk.\n" +
                    "Added date-range filter presets in Sales Management."
            );
            initial.setLatest(true);
            releaseRepository.save(initial);
        }

        if (adminUserRepository.count() == 0 && !seedEmail.isBlank() && !seedPassword.isBlank()) {
            AdminUser admin = new AdminUser();
            admin.setEmail(seedEmail.trim().toLowerCase());
            admin.setFullName("Super Admin");
            admin.setPasswordHash(passwordEncoder.encode(seedPassword));
            admin.setRole("SUPER_ADMIN");
            admin.setActive(true);
            adminUserRepository.save(admin);
        }
    }
}
