package com.logistics.tracking.controller;

import com.logistics.tracking.model.LocationUpdate;
import com.logistics.tracking.service.TrackingBroadcastService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Internal REST endpoint used by shipment-service (via Feign + Eureka)
 * to push a status/location change, which is then fanned out live
 * to subscribed WebSocket clients.
 */
@RestController
@RequestMapping("/api/tracking")
@RequiredArgsConstructor
public class TrackingRestController {

    private final TrackingBroadcastService broadcastService;

    @PostMapping("/broadcast")
    public ResponseEntity<Void> broadcast(@RequestBody Map<String, Object> event) {
        LocationUpdate update = new LocationUpdate(
                String.valueOf(event.get("trackingNumber")),
                String.valueOf(event.get("status")),
                event.get("latitude") == null ? 0.0 : Double.parseDouble(event.get("latitude").toString()),
                event.get("longitude") == null ? 0.0 : Double.parseDouble(event.get("longitude").toString()),
                String.valueOf(event.get("timestamp"))
        );
        broadcastService.broadcast(update);
        return ResponseEntity.ok().build();
    }
}
