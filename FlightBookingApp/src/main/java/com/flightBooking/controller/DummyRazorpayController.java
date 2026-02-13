package com.flightBooking.controller;

import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/razorpay")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class DummyRazorpayController {

    @PostMapping("/create-order")
    public Map<String, Object> createOrder(@RequestBody Map<String, Object> request) {
        Map<String, Object> response = new HashMap<>();
        response.put("orderId", "order_" + System.currentTimeMillis());
        response.put("key", "rzp_test_1A2B3C4D5E6F7G8H9I0J"); // Use your actual test key
        response.put("amount", request.get("amount"));
        response.put("currency", "INR");
        response.put("name", "SkyBooker");
        response.put("description", "Flight Booking Payment");
        response.put("status", "created");
        return response;
    }

    @PostMapping("/verify-payment")
    public Map<String, String> verifyPayment(@RequestBody String paymentData) {
        Map<String, String> response = new HashMap<>();
        response.put("status", "success");
        response.put("message", "Payment verified successfully");
        return response;
    }
}