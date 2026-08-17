package com.logistics.tracking.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LocationUpdate {
    private String trackingNumber;
    private String status;
    private double latitude;
    private double longitude;
    private String timestamp;
}
