package com.example.backend.service;


import com.example.backend.model.Role;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;
import com.example.backend.security.JwtUtil;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public Map<String, Object> register(Map<String, String> request) {
        Map<String, Object> response = new HashMap<>();

        String username = request.get("username");
        String password = request.get("password");

        // Basic validation
        if (username == null || password == null || username.isBlank() || password.isBlank()) {
            response.put("message", "Username and password are required");
            response.put("success", false);
            return response;
        }

        // Check if username already exists
        if (userRepository.findByUsername(username).isPresent()) {
            response.put("message", "Username already exists");
            response.put("success", false);
            return response;
        }

        // Create new USER (default role)
        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(Role.ROLE_USER); // ✅ FIX (IMPORTANT)

        userRepository.save(user);

        response.put("message", "User registered successfully");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        response.put("success", true);

        return response;
    }



    public Map<String, Object> login(Map<String, String> request, HttpServletResponse response) {
        Map<String, Object> result = new HashMap<>();

        String username = request.get("username");
        String password = request.get("password");

        // Find user by username
        User user = userRepository.findByUsername(username).orElse(null);

        if (user == null) {
            result.put("message", "Invalid username or password");
            result.put("success", false);
            return result;
        }

        // Check password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            result.put("message", "Invalid username or password");
            result.put("success", false);
            return result;
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getUsername(), user.getRole().name());

        // Set JWT as HttpOnly cookie
        Cookie jwtCookie = new Cookie("jwt", token);
        jwtCookie.setHttpOnly(true);
        jwtCookie.setSecure(false); // Set to true in production with HTTPS
        jwtCookie.setPath("/");
        jwtCookie.setMaxAge(24 * 60 * 60); // 24 hours
        response.addCookie(jwtCookie);

        result.put("message", "Login successful");
        result.put("username", user.getUsername());
        result.put("role", user.getRole());
        result.put("success", true);

        return result;
    }

    public Map<String, Object> logout(HttpServletResponse response) {
        Map<String, Object> result = new HashMap<>();

        // Clear JWT cookie
        Cookie jwtCookie = new Cookie("jwt", null);
        jwtCookie.setHttpOnly(true);
        jwtCookie.setSecure(false);
        jwtCookie.setPath("/");
        jwtCookie.setMaxAge(0);
        response.addCookie(jwtCookie);

        result.put("message", "Logout successful");
        result.put("success", true);

        return result;
    }
}