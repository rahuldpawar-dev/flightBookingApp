package com.flightBooking.controller;

import com.flightBooking.dto.PaymentDTO;
import com.flightBooking.service.PaymentService;


import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/{bookingId}")
    public PaymentDTO makePayment(@PathVariable Long bookingId,
                                  @RequestParam String provider) {

        return paymentService.makePayment(bookingId, provider);
    }
}
