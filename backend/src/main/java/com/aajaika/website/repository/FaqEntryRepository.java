package com.aajaika.website.repository;

import com.aajaika.website.entity.FaqEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FaqEntryRepository extends JpaRepository<FaqEntry, Long> {
    List<FaqEntry> findAllByActiveTrueOrderByDisplayOrderAsc();
    List<FaqEntry> findAllByActiveTrueAndCategoryIgnoreCaseOrderByDisplayOrderAsc(String category);
}
