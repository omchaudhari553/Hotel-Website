package com.aajaika.website.repository;

import com.aajaika.website.entity.FeatureModule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeatureModuleRepository extends JpaRepository<FeatureModule, Long> {
    List<FeatureModule> findAllByActiveTrueOrderByStageOrderAsc();
}
