package com.flightBooking.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FlightDTO {
	
    private Long flightId;
    
    @NotBlank(message = "Flight number is required")
    private String flightNumber;
    
    @NotBlank(message = "Airline name is required")
    private String airline;
    
    @NotNull(message = "Base price is required")
    @Min(value = 1000, message = "Minimum price must be 1000")
    private Double basePrice;
    
    @NotNull(message = "Total seats is required")
    @Min(value = 10, message = "At least 10 seats are required")
    private Integer totalSeats;
    
    @NotBlank(message = "Source airport code required")
    @Pattern(regexp = "^[A-Z]{3}$", message = "Airport code must be 3 uppercase letters")
    private String sourceAirportCode;
    
    @NotBlank(message = "Destination airport code required")
    @Pattern(regexp = "^[A-Z]{3}$", message = "Airport code must be 3 uppercase letters")
    private String destinationAirportCode;
}
