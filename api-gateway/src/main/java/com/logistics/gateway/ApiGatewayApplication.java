package com.logistics.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * Single public entry point for the frontend.
 * Routes /api/auth/**      -> auth-service
 *        /api/shipments/** -> shipment-service
 *        /api/tracking/**  -> tracking-service (incl. WebSocket upgrade)
 */
@SpringBootApplication
@EnableDiscoveryClient
public class ApiGatewayApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}
