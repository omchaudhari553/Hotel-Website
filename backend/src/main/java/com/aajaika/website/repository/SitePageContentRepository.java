package com.aajaika.website.repository;

import com.aajaika.website.entity.SitePageContent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface SitePageContentRepository extends JpaRepository<SitePageContent, Long> {
    Optional<SitePageContent> findByPageKeyIgnoreCase(String pageKey);
}
