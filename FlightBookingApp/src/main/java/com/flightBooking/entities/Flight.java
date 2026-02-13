package com.flightBooking.entities;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "flights")
@AttributeOverride(name = "id", column = @Column(name = "flight_id"))
@NoArgsConstructor
@Getter
@Setter
@ToString(callSuper = true, exclude = "schedules")
public class Flight extends BaseEntity {

    @Column(length = 50, unique = true)
    private String flightNumber;

    @Column(length = 80)
    private String airline;

    private Double basePrice;

    private Integer totalSeats;

    @ManyToOne
    @JoinColumn(name = "source_airport_id")
    private Airport sourceAirport;

    @ManyToOne
    @JoinColumn(name = "destination_airport_id")
    private Airport destinationAirport;

    @OneToMany(mappedBy = "flight")
    @JsonIgnore
    private List<FlightSchedule> schedules;
}
