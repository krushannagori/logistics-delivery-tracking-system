package com.logistics.shipment.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

/**
 * Feign client that talks to tracking-service through Eureka's
 * client-side load balancer (service name resolution, no hardcoded host/port).
 */
@FeignClient(name = "tracking-service")
public interface TrackingServiceClient {

    @PostMapping("/api/tracking/broadcast")
    void broadcastStatusChange(@RequestBody Map<String, Object> event);
}
