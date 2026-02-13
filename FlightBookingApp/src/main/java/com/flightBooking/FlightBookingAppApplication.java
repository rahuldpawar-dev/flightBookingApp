package com.flightBooking;

import org.modelmapper.Conditions;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class FlightBookingAppApplication {

	public static void main(String[] args) {
		SpringApplication.run(FlightBookingAppApplication.class, args);
	}

	@Bean
	ModelMapper modelMapper() {
	    ModelMapper mapper = new ModelMapper();
	    mapper.getConfiguration()
	            .setMatchingStrategy(MatchingStrategies.STRICT)
	            .setPropertyCondition(Conditions.isNotNull());
	    return mapper;
	}
}
