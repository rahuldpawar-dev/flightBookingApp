package com.flightBooking.controller;

import com.flightBooking.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment-status")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PaymentStatusController {

    private final BookingService bookingService;

    @PutMapping("/update/{bookingId}")
    public String updatePaymentStatus(@PathVariable Long bookingId, @RequestParam String status) {
        bookingService.updatePaymentStatus(bookingId, status);
        return "Payment status updated successfully";
    }
    
    @PutMapping("/cancel/{bookingId}")
    public String cancelBooking(@PathVariable Long bookingId) {
        bookingService.cancelBooking(bookingId);
        return "Booking cancelled successfully";
    }
}