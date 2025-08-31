package com.capstone.com.vfr_backend.dto;

public class JwtAuthResponse {
    private String token;
    private String username;
    private String phoneNumber;
    private String role;
    private String message;

    public JwtAuthResponse(String token, String username, String phoneNumber, String role, String message) {
        this.token = token;
        this.username = username;
        this.phoneNumber = phoneNumber;
        this.role = role;
        this.message = message;
    }

    // Getters and Setters
    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
}