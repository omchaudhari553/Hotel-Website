package com.aajaika.website.repository;

import com.aajaika.website.entity.Release;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReleaseRepository extends JpaRepository<Release, Long> {
    Optional<Release> findFirstByPlatformIgnoreCaseAndLatestTrueOrderByReleaseDateDesc(String platform);
    List<Release> findAllByPlatformIgnoreCaseOrderByReleaseDateDesc(String platform);
    List<Release> findAllByOrderByReleaseDateDesc();
}
