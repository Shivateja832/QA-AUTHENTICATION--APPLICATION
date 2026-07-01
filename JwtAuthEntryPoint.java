package com.qaauth.app.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.qaauth.app.dto.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

/**
 * Returns a JSON 401 body when an unauthenticated request hits any protected
 * endpoint (e.g. GET /api/dashboard with no/invalid JWT).
 * Uses the Spring-managed ObjectMapper (configured with JavaTimeModule in
 * JacksonConfig) so Instant fields serialize without error.
 */
@Component
public class JwtAuthEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;

    @Autowired
    public JwtAuthEntryPoint(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response,
                         AuthenticationException authException) throws IOException {

        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

        ApiResponse body = ApiResponse.error("Unauthorized: valid JWT required to access this resource");
        response.getWriter().write(objectMapper.writeValueAsString(body));
    }
}
