package com.logistics.tracking.controller;

import com.logistics.tracking.model.LocationUpdate;
import com.logistics.tracking.service.TrackingBroadcastService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;

/**
 * Allows a delivery agent's mobile client to publish its own GPS
 * position directly over the WebSocket channel: /app/track.update
 */
@Controller
@RequiredArgsConstructor
public class TrackingStompController {

    private final TrackingBroadcastService broadcastService;

    @MessageMapping("/track.update")
    public void handleAgentLocationUpdate(LocationUpdate update) {
        broadcastService.broadcast(update);
    }
}
