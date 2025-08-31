package com.capstone.com.vfr_backend.dto;

import java.time.LocalDate;





public class AddVASPackdto {
    private String packTitle;
    private String description;
    private double price;
    private LocalDate launchDate;
    private boolean status;
    private String serviceType;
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
    public AddVASPackdto() {}
    
    public AddVASPackdto(String packTitle, String description, double price, LocalDate launchDate, boolean status,
            String serviceType) {
        this.packTitle = packTitle;
        this.description = description;
        this.price = price;
        this.launchDate = launchDate;
        this.status = status;
        this.serviceType = serviceType;
    }
    
}
