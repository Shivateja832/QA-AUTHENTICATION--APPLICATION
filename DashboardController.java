package com.qaauth.app.controller;

import com.qaauth.app.dto.ApiResponse;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class DashboardController {

    @GetMapping("/dashboard")
    public ApiResponse dashboard(Authentication authentication) {
        String email = authentication.getName();

        Map<String, Object> data = Map.of(
                "email",   email,
                "route",   "/dashboard",
                "message", "Welcome to your dashboard"
        );

        return ApiResponse.success("Dashboard data retrieved", data);
    }
}
