package com.capstone.com.vfr_backend.dto;



public class AddFeedbackdto {
    private Integer overallRating;
    private Integer qsRating;
    private Integer vmRating;
    private Integer csRating;
    private Integer euRating;
    private String comment;
    private String pros;
    private String cons;
    

    // Instead of embedding full User and VASPack (to avoid recursion)
    private Long userId;
    private Long vasPackId;


    public AddFeedbackdto() {}

    public AddFeedbackdto(Integer overallRating, Integer qsRating, Integer vmRating,
                       Integer csRating, Integer euRating, String comment, String pros,
                       String cons, Long userId, Long vasPackId) {
        
        this.overallRating = overallRating;
        this.qsRating = qsRating;
        this.vmRating = vmRating;
        this.csRating = csRating;
        this.euRating = euRating;
        this.comment = comment;
        this.pros = pros;
        this.cons = cons;
        this.userId = userId;
        this.vasPackId = vasPackId;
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

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getVasPackId() {
        return vasPackId;
    }

    public void setVasPackId(Long vasPackId) {
        this.vasPackId = vasPackId;
    }
}
