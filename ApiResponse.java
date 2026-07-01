package com.qaauth.app.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.Instant;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse {

    private boolean success;
    private String message;
    private Object data;
    private List<String> errors;
    private Instant timestamp = Instant.now();

    public ApiResponse() {}

    // Getters
    public boolean isSuccess() { return success; }
    public String getMessage() { return message; }
    public Object getData() { return data; }
    public List<String> getErrors() { return errors; }
    public Instant getTimestamp() { return timestamp; }

    // Setters
    public void setSuccess(boolean success) { this.success = success; }
    public void setMessage(String message) { this.message = message; }
    public void setData(Object data) { this.data = data; }
    public void setErrors(List<String> errors) { this.errors = errors; }
    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }

    // Static factories
    public static ApiResponse success(String message, Object data) {
        ApiResponse r = new ApiResponse();
        r.success = true;
        r.message = message;
        r.data = data;
        return r;
    }

    public static ApiResponse success(String message) {
        ApiResponse r = new ApiResponse();
        r.success = true;
        r.message = message;
        return r;
    }

    public static ApiResponse error(String message) {
        ApiResponse r = new ApiResponse();
        r.success = false;
        r.message = message;
        return r;
    }

    public static ApiResponse error(String message, List<String> errors) {
        ApiResponse r = new ApiResponse();
        r.success = false;
        r.message = message;
        r.errors = errors;
        return r;
    }

    // Builder (kept so existing callers compile — delegates to static factories)
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private boolean success;
        private String message;
        private Object data;
        private List<String> errors;
        private Instant timestamp = Instant.now();

        public Builder success(boolean success) { this.success = success; return this; }
        public Builder message(String message) { this.message = message; return this; }
        public Builder data(Object data) { this.data = data; return this; }
        public Builder errors(List<String> errors) { this.errors = errors; return this; }
        public Builder timestamp(Instant timestamp) { this.timestamp = timestamp; return this; }

        public ApiResponse build() {
            ApiResponse r = new ApiResponse();
            r.success = this.success;
            r.message = this.message;
            r.data = this.data;
            r.errors = this.errors;
            r.timestamp = this.timestamp;
            return r;
        }
    }
}
