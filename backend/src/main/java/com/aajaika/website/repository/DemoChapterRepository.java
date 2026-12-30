package com.aajaika.website.repository;

import com.aajaika.website.entity.DemoChapter;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DemoChapterRepository extends JpaRepository<DemoChapter, Long> {
    List<DemoChapter> findAllByActiveTrueOrderByDisplayOrderAsc();
}
