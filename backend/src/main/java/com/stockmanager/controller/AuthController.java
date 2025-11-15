package com.stockmanager.controller;

import com.stockmanager.dto.LoginRequest;
import com.stockmanager.dto.LoginResponse;
import com.stockmanager.entity.UserInfo;
import com.stockmanager.repository.UserInfoRepository;
import com.stockmanager.security.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {
    
    @Autowired
    private UserInfoRepository userInfoRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            UserInfo user = userInfoRepository.findByUsername(loginRequest.getUsername())
                    .orElseThrow(() -> new RuntimeException("Invalid username or password"));
            
            if (!loginRequest.getPassword().equals(user.getPassword())) {
                throw new RuntimeException("Invalid username or password");
            }
            
            String token = jwtUtil.generateToken(user.getUsername(), user.getId());
            
            LoginResponse response = new LoginResponse(token, user.getUsername(), user.getId());
            return ResponseEntity.ok(response);
            
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }
    
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        // Stateless JWT - logout handled by client removing token
        Map<String, String> response = new HashMap<>();
        response.put("message", "Logout successful");
        return ResponseEntity.ok(response);
    }
}
