package com.flightBooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.flightBooking.entities.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

}
