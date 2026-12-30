package com.aajaika.website.repository;

import com.aajaika.website.entity.Enquiry;
import com.aajaika.website.entity.EnquiryStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {
    Page<Enquiry> findByStatus(EnquiryStatus status, Pageable pageable);
}
