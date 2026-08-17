package com.logistics.shipment.dto;

import jakarta.validation.constraints.NotBlank;

public record ShipmentRequest(
        @NotBlank String senderName,
        @NotBlank String senderAddress,
        @NotBlank String receiverName,
        @NotBlank String receiverAddress
) {}
