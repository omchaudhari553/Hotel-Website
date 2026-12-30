package com.aajaika.website.controller;

import com.aajaika.website.entity.*;
import com.aajaika.website.repository.*;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/content")
public class AdminContentController {

    private final EnquiryRepository enquiryRepository;
    private final FeatureModuleRepository featureModuleRepository;
    private final PricingPlanRepository pricingPlanRepository;
    private final FaqEntryRepository faqEntryRepository;
    private final DemoChapterRepository demoChapterRepository;
    private final ReleaseRepository releaseRepository;
    private final PageEventRepository pageEventRepository;
    private final SitePageContentRepository sitePageContentRepository;
    private final AuditLogRepository auditLogRepository;

    public AdminContentController(
            EnquiryRepository enquiryRepository,
            FeatureModuleRepository featureModuleRepository,
            PricingPlanRepository pricingPlanRepository,
            FaqEntryRepository faqEntryRepository,
            DemoChapterRepository demoChapterRepository,
            ReleaseRepository releaseRepository,
            PageEventRepository pageEventRepository,
            SitePageContentRepository sitePageContentRepository,
            AuditLogRepository auditLogRepository
    ) {
        this.enquiryRepository = enquiryRepository;
        this.featureModuleRepository = featureModuleRepository;
        this.pricingPlanRepository = pricingPlanRepository;
        this.faqEntryRepository = faqEntryRepository;
        this.demoChapterRepository = demoChapterRepository;
        this.releaseRepository = releaseRepository;
        this.pageEventRepository = pageEventRepository;
        this.sitePageContentRepository = sitePageContentRepository;
        this.auditLogRepository = auditLogRepository;
    }

    private void recordAudit(Authentication auth, String action, String targetType, String targetId, String details) {
        AuditLog log = new AuditLog();
        log.setActorEmail(auth != null ? auth.getName() : "system");
        log.setAction(action);
        log.setTargetType(targetType);
        log.setTargetId(targetId);
        log.setDetails(details);
        auditLogRepository.save(log);
    }

    @GetMapping("/summary")
    public Map<String, Long> getSummary() {
        Map<String, Long> summary = new LinkedHashMap<>();
        summary.put("enquiries", enquiryRepository.count());
        summary.put("features", featureModuleRepository.count());
        summary.put("plans", pricingPlanRepository.count());
        summary.put("faqs", faqEntryRepository.count());
        summary.put("demoChapters", demoChapterRepository.count());
        summary.put("releases", releaseRepository.count());
        summary.put("pages", sitePageContentRepository.count());
        summary.put("events", pageEventRepository.count());
        return summary;
    }

    // --- Features ---
    @GetMapping("/features")
    public List<FeatureModule> listFeatures() {
        return featureModuleRepository.findAll(Sort.by(Sort.Direction.ASC, "stageOrder"));
    }

    @PostMapping("/features")
    @ResponseStatus(HttpStatus.CREATED)
    public FeatureModule createFeature(@RequestBody FeatureModule feature, Authentication auth) {
        FeatureModule saved = featureModuleRepository.save(feature);
        recordAudit(auth, "CREATE_FEATURE", "FEATURE", String.valueOf(saved.getId()), "Created feature: " + saved.getTitle());
        return saved;
    }

    @PutMapping("/features/{id}")
    public FeatureModule updateFeature(@PathVariable Long id, @RequestBody FeatureModule updated, Authentication auth) {
        FeatureModule existing = featureModuleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Feature not found"));
        if (updated.getSlug() != null) existing.setSlug(updated.getSlug());
        if (updated.getTitle() != null) existing.setTitle(updated.getTitle());
        if (updated.getCategory() != null) existing.setCategory(updated.getCategory());
        if (updated.getIcon() != null) existing.setIcon(updated.getIcon());
        if (updated.getShortDesc() != null) existing.setShortDesc(updated.getShortDesc());
        if (updated.getHighlightsJson() != null) existing.setHighlightsJson(updated.getHighlightsJson());
        if (updated.getPreviewTag() != null) existing.setPreviewTag(updated.getPreviewTag());
        if (updated.getImageUrl() != null) existing.setImageUrl(updated.getImageUrl());
        existing.setStageOrder(updated.getStageOrder());
        existing.setActive(updated.isActive());
        FeatureModule saved = featureModuleRepository.save(existing);
        recordAudit(auth, "UPDATE_FEATURE", "FEATURE", String.valueOf(saved.getId()), "Updated feature: " + saved.getTitle());
        return saved;
    }

    @DeleteMapping("/features/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFeature(@PathVariable Long id, Authentication auth) {
        featureModuleRepository.deleteById(id);
        recordAudit(auth, "DELETE_FEATURE", "FEATURE", String.valueOf(id), "Deleted feature #" + id);
    }

    // --- Pricing Plans ---
    @GetMapping("/plans")
    public List<PricingPlan> listPlans() {
        return pricingPlanRepository.findAll(Sort.by(Sort.Direction.ASC, "displayOrder"));
    }

    @PostMapping("/plans")
    @ResponseStatus(HttpStatus.CREATED)
    public PricingPlan createPlan(@RequestBody PricingPlan plan, Authentication auth) {
        if (plan.getCtaLabel() == null || plan.getCtaLabel().isBlank()) plan.setCtaLabel("Choose Plan");
        if (plan.getScope() == null || plan.getScope().isBlank()) plan.setScope("Hotel & Restaurant POS");
        if (plan.getLimitsText() == null || plan.getLimitsText().isBlank()) plan.setLimitsText("Full Module Access");
        if (plan.getTaxText() == null || plan.getTaxText().isBlank()) plan.setTaxText("18% GST Extra");
        PricingPlan saved = pricingPlanRepository.save(plan);
        recordAudit(auth, "CREATE_PLAN", "PLAN", String.valueOf(saved.getId()), "Created plan: " + saved.getName());
        return saved;
    }

    @PutMapping("/plans/{id}")
    public PricingPlan updatePlan(@PathVariable Long id, @RequestBody PricingPlan updated, Authentication auth) {
        PricingPlan existing = pricingPlanRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Plan not found"));
        if (updated.getPlanCode() != null) existing.setPlanCode(updated.getPlanCode());
        if (updated.getName() != null) existing.setName(updated.getName());
        if (updated.getMonthlyPrice() != null) existing.setMonthlyPrice(updated.getMonthlyPrice());
        if (updated.getYearlyPrice() != null) existing.setYearlyPrice(updated.getYearlyPrice());
        if (updated.getMonthlyPeriod() != null) existing.setMonthlyPeriod(updated.getMonthlyPeriod());
        if (updated.getYearlyPeriod() != null) existing.setYearlyPeriod(updated.getYearlyPeriod());
        if (updated.getTagline() != null) existing.setTagline(updated.getTagline());
        existing.setRecommended(updated.isRecommended());
        if (updated.getCtaLabel() != null) existing.setCtaLabel(updated.getCtaLabel());
        if (updated.getHighlightsJson() != null) existing.setHighlightsJson(updated.getHighlightsJson());
        if (updated.getScope() != null) existing.setScope(updated.getScope());
        if (updated.getLimitsText() != null) existing.setLimitsText(updated.getLimitsText());
        if (updated.getTaxText() != null) existing.setTaxText(updated.getTaxText());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setActive(updated.isActive());
        PricingPlan saved = pricingPlanRepository.save(existing);
        recordAudit(auth, "UPDATE_PLAN", "PLAN", String.valueOf(saved.getId()), "Updated plan: " + saved.getName());
        return saved;
    }

    @DeleteMapping("/plans/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePlan(@PathVariable Long id, Authentication auth) {
        pricingPlanRepository.deleteById(id);
        recordAudit(auth, "DELETE_PLAN", "PLAN", String.valueOf(id), "Deleted plan #" + id);
    }

    // --- FAQs ---
    @GetMapping("/faqs")
    public List<FaqEntry> listFaqs() {
        return faqEntryRepository.findAll(Sort.by(Sort.Direction.ASC, "displayOrder"));
    }

    @PostMapping("/faqs")
    @ResponseStatus(HttpStatus.CREATED)
    public FaqEntry createFaq(@RequestBody FaqEntry faq, Authentication auth) {
        FaqEntry saved = faqEntryRepository.save(faq);
        recordAudit(auth, "CREATE_FAQ", "FAQ", String.valueOf(saved.getId()), "Created FAQ: " + saved.getQuestion());
        return saved;
    }

    @PutMapping("/faqs/{id}")
    public FaqEntry updateFaq(@PathVariable Long id, @RequestBody FaqEntry updated, Authentication auth) {
        FaqEntry existing = faqEntryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "FAQ not found"));
        if (updated.getCategory() != null) existing.setCategory(updated.getCategory());
        if (updated.getQuestion() != null) existing.setQuestion(updated.getQuestion());
        if (updated.getAnswer() != null) existing.setAnswer(updated.getAnswer());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setActive(updated.isActive());
        FaqEntry saved = faqEntryRepository.save(existing);
        recordAudit(auth, "UPDATE_FAQ", "FAQ", String.valueOf(saved.getId()), "Updated FAQ #" + saved.getId());
        return saved;
    }

    @DeleteMapping("/faqs/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFaq(@PathVariable Long id, Authentication auth) {
        faqEntryRepository.deleteById(id);
        recordAudit(auth, "DELETE_FAQ", "FAQ", String.valueOf(id), "Deleted FAQ #" + id);
    }

    // --- Demo Chapters ---
    @GetMapping("/demo-chapters")
    public List<DemoChapter> listDemoChapters() {
        return demoChapterRepository.findAll(Sort.by(Sort.Direction.ASC, "displayOrder"));
    }

    @PostMapping("/demo-chapters")
    @ResponseStatus(HttpStatus.CREATED)
    public DemoChapter createDemoChapter(@RequestBody DemoChapter chapter, Authentication auth) {
        DemoChapter saved = demoChapterRepository.save(chapter);
        recordAudit(auth, "CREATE_DEMO", "DEMO_CHAPTER", String.valueOf(saved.getId()), "Created demo chapter: " + saved.getTitle());
        return saved;
    }

    @PutMapping("/demo-chapters/{id}")
    public DemoChapter updateDemoChapter(@PathVariable Long id, @RequestBody DemoChapter updated, Authentication auth) {
        DemoChapter existing = demoChapterRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Demo chapter not found"));
        if (updated.getSlug() != null) existing.setSlug(updated.getSlug());
        if (updated.getTitle() != null) existing.setTitle(updated.getTitle());
        if (updated.getDuration() != null) existing.setDuration(updated.getDuration());
        if (updated.getSummary() != null) existing.setSummary(updated.getSummary());
        if (updated.getScreenTitle() != null) existing.setScreenTitle(updated.getScreenTitle());
        if (updated.getScreenshotUrl() != null) existing.setScreenshotUrl(updated.getScreenshotUrl());
        if (updated.getMetricsJson() != null) existing.setMetricsJson(updated.getMetricsJson());
        if (updated.getRowsJson() != null) existing.setRowsJson(updated.getRowsJson());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setActive(updated.isActive());
        DemoChapter saved = demoChapterRepository.save(existing);
        recordAudit(auth, "UPDATE_DEMO", "DEMO_CHAPTER", String.valueOf(saved.getId()), "Updated demo chapter: " + saved.getTitle());
        return saved;
    }

    @DeleteMapping("/demo-chapters/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDemoChapter(@PathVariable Long id, Authentication auth) {
        demoChapterRepository.deleteById(id);
        recordAudit(auth, "DELETE_DEMO", "DEMO_CHAPTER", String.valueOf(id), "Deleted demo chapter #" + id);
    }

    // --- Site CMS Pages ---
    @GetMapping("/pages")
    public List<SitePageContent> listPages() {
        return sitePageContentRepository.findAll();
    }

    @GetMapping("/pages/{pageKey}")
    public SitePageContent getPage(@PathVariable String pageKey) {
        return sitePageContentRepository.findByPageKeyIgnoreCase(pageKey)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Page not found: " + pageKey));
    }

    @PutMapping("/pages/{pageKey}")
    public SitePageContent upsertPageContent(@PathVariable String pageKey, @RequestBody SitePageContent body, Authentication auth) {
        SitePageContent content = sitePageContentRepository.findByPageKeyIgnoreCase(pageKey)
                .orElseGet(SitePageContent::new);
        content.setPageKey(pageKey.toLowerCase());
        content.setTitle(body.getTitle() != null ? body.getTitle() : pageKey);
        content.setSubtitle(body.getSubtitle());
        content.setPayloadJson(body.getPayloadJson() != null ? body.getPayloadJson() : "{}");
        content.setUpdatedAt(Instant.now());
        SitePageContent saved = sitePageContentRepository.save(content);
        recordAudit(auth, "UPDATE_PAGE", "PAGE_CMS", saved.getPageKey(), "Updated CMS page: " + saved.getPageKey());
        return saved;
    }

    @DeleteMapping("/pages/{pageKey}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePage(@PathVariable String pageKey, Authentication auth) {
        sitePageContentRepository.findByPageKeyIgnoreCase(pageKey)
                .ifPresent(p -> {
                    sitePageContentRepository.delete(p);
                    recordAudit(auth, "DELETE_PAGE", "PAGE_CMS", pageKey, "Deleted CMS page: " + pageKey);
                });
    }

    // --- Page Analytics Events ---
    @GetMapping("/events")
    public List<PageEvent> listRecentEvents() {
        return pageEventRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }
}
