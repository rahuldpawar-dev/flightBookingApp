package com.flightBooking.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "flight_schedules")
@AttributeOverride(name = "id", column = @Column(name = "schedule_id"))
@NoArgsConstructor
@Getter
@Setter
@ToString(callSuper = true, exclude = "flight")
public class FlightSchedule extends BaseEntity {

    private LocalDateTime departureDatetime;

    private LocalDateTime arrivalDatetime;

    private Integer availableSeats;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private ScheduleStatus status;

    @ManyToOne
    @JoinColumn(name = "flight_id")
    private Flight flight;
}

