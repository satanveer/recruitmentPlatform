package com.colbin.recruitment.controller;

import com.colbin.recruitment.dto.ApiResponse;
import com.colbin.recruitment.model.User;
import com.colbin.recruitment.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            
            User user = userService.getUserProfile(email);
            
            // Create a safe user profile (without password)
            User safeUser = new User();
            safeUser.setId(user.getId());
            safeUser.setFirstName(user.getFirstName());
            safeUser.setLastName(user.getLastName());
            safeUser.setEmail(user.getEmail());
            safeUser.setPhoneNumber(user.getPhoneNumber());
            safeUser.setPosition(user.getPosition());
            safeUser.setCompany(user.getCompany());
            safeUser.setExperience(user.getExperience());
            safeUser.setSkills(user.getSkills());
            safeUser.setBio(user.getBio());
            safeUser.setCreatedAt(user.getCreatedAt());
            safeUser.setUpdatedAt(user.getUpdatedAt());
            
            return ResponseEntity.ok(new ApiResponse(true, "Profile retrieved successfully", safeUser));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Failed to retrieve profile: " + e.getMessage()));
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateUserProfile(@RequestBody User updatedUser) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            
            User user = userService.updateUser(email, updatedUser);
            
            // Create a safe user profile (without password)
            User safeUser = new User();
            safeUser.setId(user.getId());
            safeUser.setFirstName(user.getFirstName());
            safeUser.setLastName(user.getLastName());
            safeUser.setEmail(user.getEmail());
            safeUser.setPhoneNumber(user.getPhoneNumber());
            safeUser.setPosition(user.getPosition());
            safeUser.setCompany(user.getCompany());
            safeUser.setExperience(user.getExperience());
            safeUser.setSkills(user.getSkills());
            safeUser.setBio(user.getBio());
            safeUser.setCreatedAt(user.getCreatedAt());
            safeUser.setUpdatedAt(user.getUpdatedAt());
            
            return ResponseEntity.ok(new ApiResponse(true, "Profile updated successfully", safeUser));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Failed to update profile: " + e.getMessage()));
        }
    }
}