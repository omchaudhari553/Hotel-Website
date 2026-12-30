package com.aajaika.website.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "demo_chapters")
public class DemoChapter {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 60)
    private String slug;

    @Column(nullable = false, length = 140)
    private String title;

    @Column(nullable = false, length = 20)
    private String duration;

    @Column(nullable = false, length = 400)
    private String summary;

    @Column(nullable = false, length = 160)
    private String screenTitle;

    @Column(length = 255)
    private String screenshotUrl;

    @Column(nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String metricsJson;

    @Column(nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String rowsJson;

    @Column(nullable = false)
    private int displayOrder;

    @Column(nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public String getScreenTitle() { return screenTitle; }
    public void setScreenTitle(String screenTitle) { this.screenTitle = screenTitle; }
    public String getScreenshotUrl() { return screenshotUrl; }
    public void setScreenshotUrl(String screenshotUrl) { this.screenshotUrl = screenshotUrl; }
    public String getMetricsJson() { return metricsJson; }
    public void setMetricsJson(String metricsJson) { this.metricsJson = metricsJson; }
    public String getRowsJson() { return rowsJson; }
    public void setRowsJson(String rowsJson) { this.rowsJson = rowsJson; }
    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
