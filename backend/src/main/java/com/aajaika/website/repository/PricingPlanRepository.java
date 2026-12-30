package com.aajaika.website.repository;

import com.aajaika.website.entity.PricingPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PricingPlanRepository extends JpaRepository<PricingPlan, Long> {
    List<PricingPlan> findAllByActiveTrueOrderByDisplayOrderAsc();
}
