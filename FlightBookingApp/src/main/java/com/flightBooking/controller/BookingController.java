package com.flightBooking.controller;

import com.flightBooking.dto.BookingDTO;
import com.flightBooking.dto.CreateBookingRequest;
import com.flightBooking.service.BookingService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public BookingDTO createBooking(@Valid @RequestBody CreateBookingRequest req) {
        return bookingService.createBooking(req);
    }

    @GetMapping("/{id}")
    public BookingDTO getBooking(@PathVariable Long id) {
        return bookingService.getBooking(id);
    }
    
    @GetMapping("/user/{userId}")
    public List<BookingDTO> getUserBookings(@PathVariable Long userId) {
        return bookingService.getUserBookings(userId);
    }
    
    @PutMapping("/cancel/{id}")
    public String cancelBooking(@PathVariable Long id) {
        bookingService.cancelBooking(id);
        return "Booking cancelled successfully";
    }
}
