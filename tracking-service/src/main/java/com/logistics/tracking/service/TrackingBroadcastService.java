package com.logistics.tracking.service;

import com.logistics.tracking.model.LocationUpdate;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TrackingBroadcastService {

    private final SimpMessagingTemplate messagingTemplate;

    public void broadcast(LocationUpdate update) {
        messagingTemplate.convertAndSend(
                "/topic/shipment/" + update.getTrackingNumber(),
                update
        );
    }
}
