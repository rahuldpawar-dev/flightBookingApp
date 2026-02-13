package com.flightBooking.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.util.List;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookingDTO {
    private Long bookingId;
    
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Schedule ID is required")
    private Long scheduleId;

    private String bookingDatetime;
    
    private Double totalAmount;

    private String paymentStatus;
    
    private String bookingStatus;

    private List<PassengerDTO> passengers;
    
    // Flight details
    private String flightNumber;
    private String sourceAirport;
    private String destinationAirport;
    private String departureTime;
}