package com.aajaika.website.controller;

import com.aajaika.website.entity.*;
import com.aajaika.website.repository.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;

@RestController
@RequestMapping("/api/public")
public class SiteContentController {

    private final FeatureModuleRepository featureModuleRepository;
    private final PricingPlanRepository pricingPlanRepository;
    private final FaqEntryRepository faqEntryRepository;
    private final DemoChapterRepository demoChapterRepository;
    private final SitePageContentRepository sitePageContentRepository;
    private final PageEventRepository pageEventRepository;
    private final ObjectMapper objectMapper;

    public SiteContentController(
            FeatureModuleRepository featureModuleRepository,
            PricingPlanRepository pricingPlanRepository,
            FaqEntryRepository faqEntryRepository,
            DemoChapterRepository demoChapterRepository,
            SitePageContentRepository sitePageContentRepository,
            PageEventRepository pageEventRepository,
            ObjectMapper objectMapper
    ) {
        this.featureModuleRepository = featureModuleRepository;
        this.pricingPlanRepository = pricingPlanRepository;
        this.faqEntryRepository = faqEntryRepository;
        this.demoChapterRepository = demoChapterRepository;
        this.sitePageContentRepository = sitePageContentRepository;
        this.pageEventRepository = pageEventRepository;
        this.objectMapper = objectMapper;
    }

    @GetMapping("/features")
    public List<Map<String, Object>> getFeatures() {
        return featureModuleRepository.findAllByActiveTrueOrderByStageOrderAsc().stream()
                .map(f -> {
                    Map<String, Object> map = new LinkedHashMap<>();
                    map.put("id", f.getSlug());
                    map.put("title", f.getTitle());
                    map.put("category", f.getCategory());
                    map.put("icon", f.getIcon());
                    map.put("shortDesc", f.getShortDesc());
                    map.put("highlights", parseJsonList(f.getHighlightsJson()));
                    map.put("previewTag", f.getPreviewTag());
                    map.put("image", f.getImageUrl());
                    map.put("stageOrder", f.getStageOrder());
                    return map;
                })
                .toList();
    }

    @GetMapping("/plans")
    public List<Map<String, Object>> getPricingPlans() {
        return pricingPlanRepository.findAllByActiveTrueOrderByDisplayOrderAsc().stream()
                .map(p -> {
                    Map<String, Object> details = new LinkedHashMap<>();
                    details.put("scope", p.getScope());
                    details.put("limits", p.getLimitsText());
                    details.put("tax", p.getTaxText());

                    Map<String, Object> map = new LinkedHashMap<>();
                    map.put("id", p.getPlanCode());
                    map.put("dbId", p.getId());
                    map.put("name", p.getName());
                    map.put("monthlyPrice", p.getMonthlyPrice());
                    map.put("yearlyPrice", p.getYearlyPrice());
                    map.put("monthlyPeriod", p.getMonthlyPeriod());
                    map.put("yearlyPeriod", p.getYearlyPeriod());
                    map.put("tagline", p.getTagline());
                    map.put("recommended", p.isRecommended());
                    map.put("ctaLabel", p.getCtaLabel());
                    map.put("highlights", parseJsonList(p.getHighlightsJson()));
                    map.put("details", details);
                    return map;
                })
                .toList();
    }

    @GetMapping("/faqs")
    public List<FaqEntry> getFaqs(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank() && !"All".equalsIgnoreCase(category)) {
            return faqEntryRepository.findAllByActiveTrueAndCategoryIgnoreCaseOrderByDisplayOrderAsc(category.trim());
        }
        return faqEntryRepository.findAllByActiveTrueOrderByDisplayOrderAsc();
    }

    @GetMapping("/demo-chapters")
    public List<Map<String, Object>> getDemoChapters() {
        return demoChapterRepository.findAllByActiveTrueOrderByDisplayOrderAsc().stream()
                .map(c -> {
                    Map<String, Object> map = new LinkedHashMap<>();
                    map.put("id", c.getSlug());
                    map.put("title", c.getTitle());
                    map.put("duration", c.getDuration());
                    map.put("summary", c.getSummary());
                    map.put("screenTitle", c.getScreenTitle());
                    map.put("screenshot", c.getScreenshotUrl());
                    map.put("metrics", parseJsonObjectList(c.getMetricsJson()));
                    map.put("rows", parseJsonObjectList(c.getRowsJson()));
                    return map;
                })
                .toList();
    }

    @GetMapping("/pages")
    public List<Map<String, Object>> getAllPages() {
        return sitePageContentRepository.findAll().stream()
                .map(content -> {
                    Map<String, Object> map = new LinkedHashMap<>();
                    map.put("pageKey", content.getPageKey());
                    map.put("title", content.getTitle());
                    map.put("subtitle", content.getSubtitle());
                    map.put("data", parseJsonMap(content.getPayloadJson()));
                    map.put("updatedAt", content.getUpdatedAt());
                    return map;
                })
                .toList();
    }

    @GetMapping("/bootstrap")
    public Map<String, Object> getWebsiteBootstrap() {
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("features", getFeatures());
        payload.put("plans", getPricingPlans());
        payload.put("faqs", getFaqs(null));
        payload.put("demoChapters", getDemoChapters());
        payload.put("pages", getAllPages());
        return payload;
    }

    @GetMapping("/pages/{pageKey}")
    public Map<String, Object> getPageContent(@PathVariable String pageKey) {
        SitePageContent content = sitePageContentRepository.findByPageKeyIgnoreCase(pageKey)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Page content not found: " + pageKey
                ));

        Map<String, Object> map = new LinkedHashMap<>();
        map.put("pageKey", content.getPageKey());
        map.put("title", content.getTitle());
        map.put("subtitle", content.getSubtitle());
        map.put("data", parseJsonMap(content.getPayloadJson()));
        map.put("updatedAt", content.getUpdatedAt());
        return map;
    }

    @PostMapping("/events")
    public ResponseEntity<Map<String, Object>> trackEvent(@RequestBody Map<String, String> body) {
        String eventType = body.getOrDefault("eventType", "page_view").trim();
        String pagePath = body.getOrDefault("pagePath", "/").trim();
        String metadata = body.getOrDefault("metadata", "");

        if (eventType.length() > 60) eventType = eventType.substring(0, 60);
        if (pagePath.length() > 120) pagePath = pagePath.substring(0, 120);
        if (metadata.length() > 500) metadata = metadata.substring(0, 500);

        PageEvent event = new PageEvent();
        event.setEventType(eventType);
        event.setPagePath(pagePath);
        event.setMetadata(metadata);
        pageEventRepository.save(event);

        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("ok", true, "id", event.getId()));
    }

    private List<String> parseJsonList(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return List.of();
        }
    }

    private List<Map<String, Object>> parseJsonObjectList(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return List.of();
        }
    }

    private Map<String, Object> parseJsonMap(String json) {
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return Map.of();
        }
    }
}
