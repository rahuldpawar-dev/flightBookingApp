package com.flightBooking.controller;

import com.flightBooking.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class TicketController {

    private final EmailService emailService;

    @PostMapping("/send/{bookingId}")
    public String sendTicket(@PathVariable Long bookingId) {
        emailService.sendTicketEmail(bookingId);
        return "Ticket email sent successfully!";
    }
}
