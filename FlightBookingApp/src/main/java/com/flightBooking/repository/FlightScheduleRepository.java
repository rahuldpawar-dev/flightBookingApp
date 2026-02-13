package com.flightBooking.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.flightBooking.entities.FlightSchedule;

public interface FlightScheduleRepository extends JpaRepository<FlightSchedule, Long> {

	List<FlightSchedule> findByFlightId(Long flightId);
}
