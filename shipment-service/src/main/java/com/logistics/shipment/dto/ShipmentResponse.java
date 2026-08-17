package com.logistics.shipment.dto;

import com.logistics.shipment.entity.Shipment;
import com.logistics.shipment.entity.ShipmentStatus;

import java.time.Instant;

public record ShipmentResponse(
        Long id,
        String trackingNumber,
        String senderName,
        String receiverName,
        String receiverAddress,
        ShipmentStatus status,
        Instant estimatedDelivery,
        Instant updatedAt
) {
    public static ShipmentResponse from(Shipment s) {
        return new ShipmentResponse(
                s.getId(), s.getTrackingNumber(), s.getSenderName(),
                s.getReceiverName(), s.getReceiverAddress(), s.getStatus(),
                s.getEstimatedDelivery(), s.getUpdatedAt()
        );
    }
}
