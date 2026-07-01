package com.qaauth.app.dto;

public class LoginResponse {

    private String token;
    private String tokenType;
    private String email;
    private long expiresInMs;

    public LoginResponse() {}

    public LoginResponse(String token, String tokenType, String email, long expiresInMs) {
        this.token = token;
        this.tokenType = tokenType;
        this.email = email;
        this.expiresInMs = expiresInMs;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getTokenType() { return tokenType; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public long getExpiresInMs() { return expiresInMs; }
    public void setExpiresInMs(long expiresInMs) { this.expiresInMs = expiresInMs; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private String token;
        private String tokenType;
        private String email;
        private long expiresInMs;

        public Builder token(String token) { this.token = token; return this; }
        public Builder tokenType(String tokenType) { this.tokenType = tokenType; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder expiresInMs(long expiresInMs) { this.expiresInMs = expiresInMs; return this; }

        public LoginResponse build() {
            return new LoginResponse(token, tokenType, email, expiresInMs);
        }
    }
}
