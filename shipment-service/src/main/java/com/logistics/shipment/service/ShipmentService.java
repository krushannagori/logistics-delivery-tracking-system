package com.logistics.shipment.service;

import com.logistics.shipment.client.TrackingServiceClient;
import com.logistics.shipment.dto.ShipmentRequest;
import com.logistics.shipment.dto.ShipmentResponse;
import com.logistics.shipment.dto.ShipmentStatusUpdateRequest;
import com.logistics.shipment.entity.Shipment;
import com.logistics.shipment.entity.ShipmentStatus;
import com.logistics.shipment.repository.ShipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;
    private final TrackingServiceClient trackingServiceClient;

    public ShipmentResponse createShipment(ShipmentRequest request) {
        Shipment shipment = Shipment.builder()
                .trackingNumber(generateTrackingNumber())
                .senderName(request.senderName())
                .senderAddress(request.senderAddress())
                .receiverName(request.receiverName())
                .receiverAddress(request.receiverAddress())
                .status(ShipmentStatus.ORDER_RECEIVED)
                .build();

        Shipment saved = shipmentRepository.save(shipment);
        return ShipmentResponse.from(saved);
    }

    public List<ShipmentResponse> getAllShipments() {
        return shipmentRepository.findAll().stream()
                .map(ShipmentResponse::from)
                .toList();
    }

    public ShipmentResponse getByTrackingNumber(String trackingNumber) {
        Shipment shipment = shipmentRepository.findByTrackingNumber(trackingNumber)
                .orElseThrow(() -> new IllegalArgumentException("Shipment not found: " + trackingNumber));
        return ShipmentResponse.from(shipment);
    }

    public ShipmentResponse assignAgent(Long shipmentId, Long agentId) {
        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new IllegalArgumentException("Shipment not found: " + shipmentId));
        shipment.setAssignedAgentId(agentId);
        return ShipmentResponse.from(shipmentRepository.save(shipment));
    }

    public ShipmentResponse updateStatus(Long shipmentId, ShipmentStatusUpdateRequest request) {
        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new IllegalArgumentException("Shipment not found: " + shipmentId));

        shipment.setStatus(request.status());
        Shipment saved = shipmentRepository.save(shipment);

        // Push a live event to tracking-service so it can fan out over WebSocket
        trackingServiceClient.broadcastStatusChange(Map.of(
                "trackingNumber", saved.getTrackingNumber(),
                "status", saved.getStatus().name(),
                "latitude", request.latitude() == null ? 0.0 : request.latitude(),
                "longitude", request.longitude() == null ? 0.0 : request.longitude(),
                "timestamp", Instant.now().toString()
        ));

        return ShipmentResponse.from(saved);
    }

    private String generateTrackingNumber() {
        return "SHP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
