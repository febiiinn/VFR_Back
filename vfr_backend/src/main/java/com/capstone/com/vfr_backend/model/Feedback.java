package com.capstone.com.vfr_backend.model;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;


@Entity

public class Feedback {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long feedbackId;
    

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    @Column(name = "Overall_rating")
    private Integer overallRating; // Over all rating

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    @Column(name = "Quality_of_Service_rating")
    private Integer qsRating; // Quality of Service rating

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    @Column(name = "Value_for_Money_rating")
    private Integer vmRating; // Value for Money rating

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    @Column(name = "Customer_Support_rating")
    private Integer csRating; //Customer Support rating

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    @Column(name= "Ease_of_Use_rating")
    private Integer euRating; //Ease of Use rating

    @Size(max = 1000, message = "Comment must not exceed 1000 characters")
    @Column(columnDefinition = "TEXT")
    private String comment;

    @Size(max = 100)
    @Column(columnDefinition = "VARCHAR(100)")
    private String pros;

    @Size(max = 100)
    @Column(columnDefinition = "VARCHAR(100)")
    private String cons;

    @CreationTimestamp
    @Column(name = "feedback_time", nullable = false, updatable = false)
    private LocalDateTime feedbackTime;

    // Many Feedback can have one Users
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)// owning side
    private User user;

    // Many Feedback can have one VASPack
    @ManyToOne
    @JoinColumn(name = "vas_pack_id", nullable=false)// owning side
    private VASPack vasPack;


      public Feedback() {
    }

    public Feedback(Long feedbackId, Integer overallRating, Integer qsRating, Integer vmRating,
                    Integer csRating, Integer euRating, String comment, String pros, String cons,
                    LocalDateTime feedbackTime, User user, VASPack vasPack) {
        this.feedbackId = feedbackId;
        this.overallRating = overallRating;
        this.qsRating = qsRating;
        this.vmRating = vmRating;
        this.csRating = csRating;
        this.euRating = euRating;
        this.comment = comment;
        this.pros = pros;
        this.cons = cons;
        this.feedbackTime = feedbackTime;
        this.user = user;
        this.vasPack = vasPack;
    }

        public Long getFeedbackId() {
        return feedbackId;
    }

    public void setFeedbackId(Long feedbackId) {
        this.feedbackId = feedbackId;
    }

    public Integer getOverallRating() {
        return overallRating;
    }

    public void setOverallRating(Integer overallRating) {
        this.overallRating = overallRating;
    }

    public Integer getQsRating() {
        return qsRating;
    }

    public void setQsRating(Integer qsRating) {
        this.qsRating = qsRating;
    }

    public Integer getVmRating() {
        return vmRating;
    }

    public void setVmRating(Integer vmRating) {
        this.vmRating = vmRating;
    }

    public Integer getCsRating() {
        return csRating;
    }

    public void setCsRating(Integer csRating) {
        this.csRating = csRating;
    }

    public Integer getEuRating() {
        return euRating;
    }

    public void setEuRating(Integer euRating) {
        this.euRating = euRating;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getPros() {
        return pros;
    }

    public void setPros(String pros) {
        this.pros = pros;
    }

    public String getCons() {
        return cons;
    }

    public void setCons(String cons) {
        this.cons = cons;
    }

    public LocalDateTime getFeedbackTime() {
        return feedbackTime;
    }

    public void setFeedbackTime(LocalDateTime feedbackTime) {
        this.feedbackTime = feedbackTime;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public VASPack getVasPack() {
        return vasPack;
    }

    public void setVasPack(VASPack vasPack) {
        this.vasPack = vasPack;
    }
}

