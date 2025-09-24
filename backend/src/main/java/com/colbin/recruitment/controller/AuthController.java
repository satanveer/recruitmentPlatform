package com.colbin.recruitment.controller;

import com.colbin.recruitment.dto.*;
import com.colbin.recruitment.model.User;
import com.colbin.recruitment.service.UserService;
import com.colbin.recruitment.util.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        try {
            User user = userService.createUser(registerRequest);
            
            // Generate JWT token for the newly registered user
            UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
            String jwt = jwtUtil.generateToken(userDetails);
            
            JwtResponse jwtResponse = new JwtResponse(jwt, user.getEmail(), user.getFirstName(), user.getLastName());
            
            return ResponseEntity.ok(new ApiResponse(true, "User registered successfully", jwtResponse));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getEmail(),
                            loginRequest.getPassword()
                    )
            );
            
            UserDetails userDetails = userDetailsService.loadUserByUsername(loginRequest.getEmail());
            String jwt = jwtUtil.generateToken(userDetails);
            
            User user = userService.findByEmail(loginRequest.getEmail()).orElse(null);
            JwtResponse jwtResponse = new JwtResponse(jwt, user.getEmail(), user.getFirstName(), user.getLastName());
            
            return ResponseEntity.ok(new ApiResponse(true, "Login successful", jwtResponse));
        } catch (BadCredentialsException e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Invalid email or password"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Authentication failed: " + e.getMessage()));
        }
    }

    @PostMapping("/validate")
    public ResponseEntity<?> validateToken(@RequestHeader("Authorization") String token) {
        try {
            if (token != null && token.startsWith("Bearer ")) {
                String jwt = token.substring(7);
                if (jwtUtil.validateToken(jwt)) {
                    String email = jwtUtil.extractUsername(jwt);
                    User user = userService.findByEmail(email).orElse(null);
                    if (user != null) {
                        return ResponseEntity.ok(new ApiResponse(true, "Token is valid", user));
                    }
                }
            }
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Invalid token"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new ApiResponse(false, "Token validation failed"));
        }
    }
}