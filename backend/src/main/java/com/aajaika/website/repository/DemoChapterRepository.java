package com.aajaika.website.repository;

import com.aajaika.website.entity.DemoChapter;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DemoChapterRepository extends JpaRepository<DemoChapter, Long> {
    List<DemoChapter> findAllByActiveTrueOrderByDisplayOrderAsc();
    Optional<DemoChapter> findBySlug(String slug);
}
