package com.qaauth.app.config;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

/**
 * Per-IP rate limiter using Bucket4j 8.x fluent API.
 * Spec: max 10 registration attempts per hour per IP -> 429 after that.
 *
 * Bucket4j 8.x removed Bandwidth.classic() and Refill class entirely.
 * New API: Bandwidth.builder().capacity(n).refillIntervally(n, duration).build()
 *
 * @Value fields are injected by Spring AFTER construction but BEFORE
 * any request arrives, so reading them inside newBucket() is always safe.
 */
@Component
public class RateLimiterService {

    private final ConcurrentMap<String, Bucket> buckets = new ConcurrentHashMap<>();

    @Value("${app.rate-limit.registration.capacity:10}")
    private int capacity;

    @Value("${app.rate-limit.registration.refill-period-hours:1}")
    private int refillPeriodHours;

    public boolean tryConsume(String ipAddress) {
        Bucket bucket = buckets.computeIfAbsent(ipAddress, k -> newBucket());
        return bucket.tryConsume(1);
    }

    private Bucket newBucket() {
        Bandwidth limit = Bandwidth.builder()
                .capacity(capacity)
                .refillIntervally(capacity, Duration.ofHours(refillPeriodHours))
                .build();
        return Bucket.builder()
                .addLimit(limit)
                .build();
    }
}
