package com.capstone.com.vfr_backend.dto;

import java.time.LocalDateTime;


public class Feedbackdto {
    private Long feedbackId;
    private Integer overallRating;
    private Integer qsRating;
    private Integer vmRating;
    private Integer csRating;
    private Integer euRating;
    private String comment;
    private String pros;
    private String cons;
    private LocalDateTime feedbackTime;

    // Instead of embedding full User and VASPack (to avoid recursion)
    private Usersdto user;
    private Long vasPackId;

    public Feedbackdto() {}

    public Feedbackdto(Long feedbackId, Integer overallRating, Integer qsRating, Integer vmRating,
                       Integer csRating, Integer euRating, String comment, String pros,
                       String cons, LocalDateTime feedbackTime, Usersdto user, Long vasPackId) {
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
        this.vasPackId = vasPackId;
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

    public Usersdto getUser() {
        return user;
    }

    public void setUser(Usersdto user) {
        this.user = user;
    }

    public Long getVasPackId() {
        return vasPackId;
    }

    public void setVasPackId(Long vasPackId) {
        this.vasPackId = vasPackId;
    }
}
