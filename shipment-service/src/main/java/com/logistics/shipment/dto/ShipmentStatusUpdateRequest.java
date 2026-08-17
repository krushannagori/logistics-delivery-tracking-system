package com.logistics.shipment.dto;

import com.logistics.shipment.entity.ShipmentStatus;
import jakarta.validation.constraints.NotNull;

public record ShipmentStatusUpdateRequest(
        @NotNull ShipmentStatus status,
        Double latitude,
        Double longitude
) {}
