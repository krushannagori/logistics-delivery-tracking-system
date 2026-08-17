package com.logistics.shipment.controller;

import com.logistics.shipment.dto.ShipmentRequest;
import com.logistics.shipment.dto.ShipmentResponse;
import com.logistics.shipment.dto.ShipmentStatusUpdateRequest;
import com.logistics.shipment.service.ShipmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shipments")
@RequiredArgsConstructor
public class ShipmentController {

    private final ShipmentService shipmentService;

    @PostMapping
    public ResponseEntity<ShipmentResponse> create(@Valid @RequestBody ShipmentRequest request) {
        return ResponseEntity.ok(shipmentService.createShipment(request));
    }

    @GetMapping
    public ResponseEntity<List<ShipmentResponse>> getAll() {
        return ResponseEntity.ok(shipmentService.getAllShipments());
    }

    @GetMapping("/track/{trackingNumber}")
    public ResponseEntity<ShipmentResponse> track(@PathVariable String trackingNumber) {
        return ResponseEntity.ok(shipmentService.getByTrackingNumber(trackingNumber));
    }

    @PatchMapping("/{id}/assign-agent/{agentId}")
    public ResponseEntity<ShipmentResponse> assignAgent(@PathVariable Long id, @PathVariable Long agentId) {
        return ResponseEntity.ok(shipmentService.assignAgent(id, agentId));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ShipmentResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody ShipmentStatusUpdateRequest request) {
        return ResponseEntity.ok(shipmentService.updateStatus(id, request));
    }
}
