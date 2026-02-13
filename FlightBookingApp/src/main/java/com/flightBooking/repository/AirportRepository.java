package com.flightBooking.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.flightBooking.entities.Airport;

public interface AirportRepository extends JpaRepository<Airport, Long> {
	Optional<Airport> findByCode(String code);

}
