package com.flightBooking.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.flightBooking.entities.Flight;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    List<Flight> findBySourceAirport_CodeIgnoreCaseAndDestinationAirport_CodeIgnoreCase(
            String sourceCode,
            String destinationCode
    );
}
