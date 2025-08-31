package com.capstone.com.vfr_backend.dto;



public class FeedbackandRatingsdto {
    private Integer overallRating;
    private Long totalFeedbacks;
    
    public FeedbackandRatingsdto() {}

    public FeedbackandRatingsdto(Integer overallRating, Long totalFeedbacks) {
        this.overallRating = overallRating;
        this.totalFeedbacks = totalFeedbacks;
    }
    public Integer getOverallRating() {
        return overallRating;
    }
    public void setOverallRating(Integer overallRating) {
        this.overallRating = overallRating;
    }
    public Long getTotalFeedbacks() {
        return totalFeedbacks;
    }
    public void setTotalFeedbacks(Long totalFeedbacks) {
        this.totalFeedbacks = totalFeedbacks;
    }
}
