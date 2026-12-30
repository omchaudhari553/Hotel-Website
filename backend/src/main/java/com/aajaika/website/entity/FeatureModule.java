package com.aajaika.website.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "feature_modules")
public class FeatureModule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 80)
    private String slug;

    @Column(nullable = false, length = 140)
    private String title;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(nullable = false, length = 50)
    private String icon;

    @Column(nullable = false, length = 500)
    private String shortDesc;

    @Column(nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String highlightsJson;

    @Column(nullable = false, length = 80)
    private String previewTag;

    @Column(nullable = false, length = 255)
    private String imageUrl;

    @Column(nullable = false)
    private int stageOrder;

    @Column(nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
    public String getShortDesc() { return shortDesc; }
    public void setShortDesc(String shortDesc) { this.shortDesc = shortDesc; }
    public String getHighlightsJson() { return highlightsJson; }
    public void setHighlightsJson(String highlightsJson) { this.highlightsJson = highlightsJson; }
    public String getPreviewTag() { return previewTag; }
    public void setPreviewTag(String previewTag) { this.previewTag = previewTag; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public int getStageOrder() { return stageOrder; }
    public void setStageOrder(int stageOrder) { this.stageOrder = stageOrder; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
