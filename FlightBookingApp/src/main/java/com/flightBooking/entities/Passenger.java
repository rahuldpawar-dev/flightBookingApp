package com.flightBooking.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "passengers")
@AttributeOverride(name = "id", column = @Column(name = "passenger_id"))
@NoArgsConstructor
@Getter
@Setter
@ToString(callSuper = true, exclude = "booking")
public class Passenger extends BaseEntity {

    @Column(length = 80)
    private String fullName;

    private Integer age;

    @Enumerated(EnumType.STRING)
    private Gender gender;

    @Column(length = 10)
    private String seatNumber;
    
    @ManyToOne
    @JoinColumn(name = "booking_id")
    @JsonIgnore
    private Booking booking;
}