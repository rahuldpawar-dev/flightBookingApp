package com.flightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.flightBooking.entities.Booking;
import java.util.Optional;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Query("SELECT b FROM Booking b LEFT JOIN FETCH b.passengers LEFT JOIN FETCH b.user LEFT JOIN FETCH b.schedule s LEFT JOIN FETCH s.flight f LEFT JOIN FETCH f.sourceAirport LEFT JOIN FETCH f.destinationAirport WHERE b.id = :id")
    Optional<Booking> findByIdWithDetails(@Param("id") Long id);
    
    @Query("SELECT b FROM Booking b LEFT JOIN FETCH b.passengers LEFT JOIN FETCH b.schedule s LEFT JOIN FETCH s.flight f LEFT JOIN FETCH f.sourceAirport LEFT JOIN FETCH f.destinationAirport WHERE b.user.id = :userId ORDER BY b.bookingDatetime DESC")
    List<Booking> findByUserIdWithDetails(@Param("userId") Long userId);
}
