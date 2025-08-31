package com.capstone.com.vfr_backend.model;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
public class VASPack {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "pack_id")
    private Long packId;

    @NotBlank(message = "Pack title is required")
    @Size(min = 3, max = 100, message = "Title must be between 3 and 100 characters")
    @Column(name = "pack_title", nullable = false, length = 100)
    private String packTitle;

    @NotBlank(message = "Description is required")
    @Size(min = 10, max = 500, message = "Description must be between 10 and 500 characters")
    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    private String description;

    // ✅ CORRECT - Use @NotNull for non-String fields
    @NotNull(message = "Price is required")
    @Column(name = "price", nullable = false)
    private double price;

    @NotNull(message = "Launch Date is required")
    @Column(name = "launch_date", nullable = false)
    private LocalDate launchDate;

    @NotNull(message = "Status is required")
    @Column(name = "status", nullable = false)
    private boolean status;

    @NotBlank(message = "Service type is required")
    @Column(name = "service_type", nullable = false)
    private String serviceType;

    // One VASPack can have many Feedback
    @OneToMany(mappedBy = "vasPack", orphanRemoval = true)
    private List<Feedback> feedbacks = new ArrayList<>();

    public VASPack() {
    }

    public VASPack(String packTitle, String description, double price, LocalDate launchDate, boolean status,
            String serviceType) {
        this.packTitle = packTitle;
        this.description = description;
        this.price = price;
        this.launchDate = launchDate;
        this.status = status;
        this.serviceType = serviceType;
    }

    public void addFeedback(Feedback fb, User user) {
        feedbacks.add(fb);
        fb.setUser(user);
    }

    public void removeFeedback(Feedback fb) {
        feedbacks.remove(fb);
        fb.setUser(null);
    }

    public Long getPackId() {
        return packId;
    }

    public void setPackId(Long packId) {
        this.packId = packId;
    }

    public String getPackTitle() {
        return packTitle;
    }

    public void setPackTitle(String packTitle) {
        this.packTitle = packTitle;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public LocalDate getLaunchDate() {
        return launchDate;
    }

    public void setLaunchDate(LocalDate launchDate) {
        this.launchDate = launchDate;
    }

    public boolean isStatus() {
        return status;
    }

    public void setStatus(boolean status) {
        this.status = status;
    }

    public String getServiceType() {
        return serviceType;
    }

    public void setServiceType(String serviceType) {
        this.serviceType = serviceType;
    }

    public List<Feedback> getFeedbacks() {
        return feedbacks;
    }

    public void setFeedbacks(List<Feedback> feedbacks) {
        this.feedbacks = feedbacks;
    }
}