package com.flightBooking.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "airports")
@AttributeOverride(name = "id", column = @Column(name = "airport_id"))
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString(callSuper = true)
public class Airport extends BaseEntity {

	@Column(length = 10, unique = true)
    private String code;

    @Column(length = 100)
    private String name;

    @Column(length = 80)
    private String city;

    @Column(length = 80)
    private String country;
}
