package com.flightBooking.service;

import com.flightBooking.dto.PaymentDTO;

public interface PaymentService {

    PaymentDTO makePayment(Long bookingId, String provider);
}
