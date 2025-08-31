package com.capstone.com.vfr_backend.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.capstone.com.vfr_backend.dto.AdminLoginRequest;
import com.capstone.com.vfr_backend.dto.AuthRequest;
import com.capstone.com.vfr_backend.dto.JwtAuthResponse;
import com.capstone.com.vfr_backend.dto.OtpVerificationRequest;
import com.capstone.com.vfr_backend.dto.UserLoginRequest;
import com.capstone.com.vfr_backend.model.User;
import com.capstone.com.vfr_backend.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody @Valid AuthRequest request) throws Exception {
        User user = authService.registerUser(request, "USER");
        return ResponseEntity.ok(user);
    }

    
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> req) throws Exception {
        authService.sendOtp(req.get("phoneNumber"));
        return ResponseEntity.ok("OTP sent successfully");
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<Boolean> verifyOtp(@RequestBody OtpVerificationRequest request) throws Exception {
        boolean verified = authService.verifyOtpAndActivateUser(request.getPhoneNumber(), request.getOtp());
        return ResponseEntity.ok(verified);
    }
    
    @PostMapping("/user-login")
    public ResponseEntity<?> userLogin(@RequestBody UserLoginRequest request) {
        try {
            JwtAuthResponse jwtResponse = authService.authenticateUserByPhone(request);
            User user = authService.getUserByPhoneNumber(request.getPhoneNumber());

            if (!"USER".equalsIgnoreCase(user.getRole())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new JwtAuthResponse(null, null, null, null, "ONLY USERS CAN LOGIN HERE."));
            }

            return ResponseEntity.ok(new JwtAuthResponse(
                    jwtResponse.getToken(),
                    user.getUsername(), 
                    user.getPhoneNumber(),
                    user.getRole(),
                    "User logged in successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new JwtAuthResponse(null, null, null, null, e.getMessage()));
        }
    }

    @PostMapping("/admin-login")
    public ResponseEntity<?> adminLogin(@RequestBody AdminLoginRequest request) {
        try {
            JwtAuthResponse jwtResponse = authService.authenticate(request);
            User user = authService.getUserByUsername(request.getUsername());

            if (!"ADMIN".equalsIgnoreCase(user.getRole())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(new JwtAuthResponse(null, null, null, null, "ACCESS DENIED: Not an ADMIN"));
            }

            return ResponseEntity.ok(new JwtAuthResponse(
                    jwtResponse.getToken(),
                    user.getUsername(),
                    user.getPhoneNumber(),
                    user.getRole(),
                    "Admin logged in successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new JwtAuthResponse(null, null, null, null, e.getMessage()));
        }
    }

}
