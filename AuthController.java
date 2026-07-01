package com.qaauth.app.controller;

import com.qaauth.app.config.RateLimiterService;
import com.qaauth.app.dto.ApiResponse;
import com.qaauth.app.dto.LoginRequest;
import com.qaauth.app.dto.LoginResponse;
import com.qaauth.app.dto.RegisterRequest;
import com.qaauth.app.entity.User;
import com.qaauth.app.exception.RateLimitExceededException;
import com.qaauth.app.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final RateLimiterService rateLimiterService;

    @Autowired
    public AuthController(AuthService authService, RateLimiterService rateLimiterService) {
        this.authService = authService;
        this.rateLimiterService = rateLimiterService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@Valid @RequestBody RegisterRequest request,
                                                HttpServletRequest httpRequest) {
        String clientIp = resolveClientIp(httpRequest);

        if (!rateLimiterService.tryConsume(clientIp)) {
            throw new RateLimitExceededException(
                    "Too many registration attempts from this IP. Please try again later.");
        }

        User createdUser = authService.register(request);

        Map<String, Object> data = Map.of(
                "id",    createdUser.getId(),
                "name",  createdUser.getName(),
                "email", createdUser.getEmail()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("User registered successfully", data));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login(@Valid @RequestBody LoginRequest request) {
        LoginResponse loginResponse = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", loginResponse));
    }

    private String resolveClientIp(HttpServletRequest request) {
        String xff = request.getHeader("X-Forwarded-For");
        if (xff != null && !xff.isBlank()) {
            return xff.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
