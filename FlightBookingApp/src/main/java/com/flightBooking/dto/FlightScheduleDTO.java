package com.flightBooking.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

import com.flightBooking.entities.ScheduleStatus;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FlightScheduleDTO {

    private Long scheduleId;

    @NotNull(message = "Flight ID is required")
    private Long flightId;

    private String flightNumber;

    @NotNull(message = "Departure date-time is required")
    private LocalDateTime departureDatetime;

    @NotNull(message = "Arrival date-time is required")
    private LocalDateTime arrivalDatetime;

    @NotNull(message = "Available seats is required")
    @Min(value = 1, message = "Available seats must be at least 1")
    private Integer availableSeats;

    @NotNull(message = "Status is required")
    private ScheduleStatus status;
}
