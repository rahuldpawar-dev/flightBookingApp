package com.flightBooking.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "payments")
@AttributeOverride(name = "id", column = @Column(name = "payment_id"))
@NoArgsConstructor
@Getter
@Setter
@ToString(callSuper = true, exclude = "booking")
public class Payment extends BaseEntity {

    @Column(length = 50)
    private String provider;

    @Column(length = 100)
    private String transactionId;

    private Double amount;

    @Column(length = 10)
    private String currency;

    @Column(length = 20)
    private String status;
    
    @OneToOne
    @JoinColumn(name = "booking_id", unique = true)
    @JsonIgnore
    private Booking booking;
}