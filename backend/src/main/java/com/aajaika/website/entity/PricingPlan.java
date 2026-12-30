package com.aajaika.website.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "pricing_plans")
public class PricingPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 60)
    private String planCode;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, columnDefinition = "NVARCHAR(30)")
    private String monthlyPrice;

    @Column(nullable = false, columnDefinition = "NVARCHAR(30)")
    private String yearlyPrice;

    @Column(nullable = false, length = 30)
    private String monthlyPeriod;

    @Column(nullable = false, length = 30)
    private String yearlyPeriod;

    @Column(nullable = false, length = 350)
    private String tagline;

    @Column(nullable = false)
    private boolean recommended;

    @Column(nullable = false, length = 80)
    private String ctaLabel;

    @Column(nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String highlightsJson;

    @Column(nullable = false, length = 120)
    private String scope;

    @Column(nullable = false, length = 120)
    private String limitsText;

    @Column(nullable = false, length = 120)
    private String taxText;

    @Column(nullable = false)
    private int displayOrder;

    @Column(nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public String getPlanCode() { return planCode; }
    public void setPlanCode(String planCode) { this.planCode = planCode; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getMonthlyPrice() { return monthlyPrice; }
    public void setMonthlyPrice(String monthlyPrice) { this.monthlyPrice = monthlyPrice; }
    public String getYearlyPrice() { return yearlyPrice; }
    public void setYearlyPrice(String yearlyPrice) { this.yearlyPrice = yearlyPrice; }
    public String getMonthlyPeriod() { return monthlyPeriod; }
    public void setMonthlyPeriod(String monthlyPeriod) { this.monthlyPeriod = monthlyPeriod; }
    public String getYearlyPeriod() { return yearlyPeriod; }
    public void setYearlyPeriod(String yearlyPeriod) { this.yearlyPeriod = yearlyPeriod; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public boolean isRecommended() { return recommended; }
    public void setRecommended(boolean recommended) { this.recommended = recommended; }
    public String getCtaLabel() { return ctaLabel; }
    public void setCtaLabel(String ctaLabel) { this.ctaLabel = ctaLabel; }
    public String getHighlightsJson() { return highlightsJson; }
    public void setHighlightsJson(String highlightsJson) { this.highlightsJson = highlightsJson; }
    public String getScope() { return scope; }
    public void setScope(String scope) { this.scope = scope; }
    public String getLimitsText() { return limitsText; }
    public void setLimitsText(String limitsText) { this.limitsText = limitsText; }
    public String getTaxText() { return taxText; }
    public void setTaxText(String taxText) { this.taxText = taxText; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
