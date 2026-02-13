package com.flightBooking.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AirportDTO {
	
	private Long airportId;
	
	@NotBlank(message = "Airport code is required")
    @Size(min = 3, max = 3, message = "Airport code must be 3 letters")
    private String code;
	
	@NotBlank(message = "Airport name is required")
    private String name;
	
	@NotBlank(message = "City is required")
    private String city;
	
	@NotBlank(message = "Country is required")
    private String country;
}
