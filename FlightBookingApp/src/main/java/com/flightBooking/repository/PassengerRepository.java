package com.flightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.flightBooking.entities.Passenger;

import java.util.List;

public interface PassengerRepository extends JpaRepository<Passenger, Long> {

    @Query("SELECT p.seatNumber FROM Passenger p WHERE p.booking.schedule.id = :scheduleId")
    List<String> findOccupiedSeatsByScheduleId(@Param("scheduleId") Long scheduleId);
    
    List<Passenger> findByBookingId(Long bookingId);
}
