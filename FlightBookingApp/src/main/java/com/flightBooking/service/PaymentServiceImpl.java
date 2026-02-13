package com.flightBooking.service;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.flightBooking.dto.PaymentDTO;
import com.flightBooking.entities.Booking;
import com.flightBooking.entities.Payment;
import com.flightBooking.entities.PaymentStatus;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.BookingRepository;
import com.flightBooking.repository.PaymentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final BookingRepository bookingRepo;
    private final PaymentRepository paymentRepo;
    private final ModelMapper mapper;

    @Override
    @Transactional
    public PaymentDTO makePayment(Long bookingId, String provider) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        // Check if payment already exists
        Payment payment = booking.getPayment();
        if (payment == null) {
            payment = new Payment();
            payment.setBooking(booking);
        }
        
        payment.setAmount(booking.getTotalAmount());
        payment.setCurrency("INR");
        payment.setProvider(provider);
        payment.setStatus(PaymentStatus.PAID.name());
        payment.setTransactionId("TXN" + System.currentTimeMillis());

        Payment saved = paymentRepo.save(payment);

        booking.setPaymentStatus(PaymentStatus.PAID);
        bookingRepo.save(booking);

        PaymentDTO dto = mapper.map(saved, PaymentDTO.class);
        dto.setPaymentId(saved.getId());
        dto.setBookingId(booking.getId());

        return dto;
    }
}
