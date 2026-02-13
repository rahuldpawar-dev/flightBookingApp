package com.flightBooking.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDTO {
    private Long paymentId;
    private Long bookingId;
    private String provider;
    private String transactionId;
    private Double amount;
    private String currency;
    private String status;
}