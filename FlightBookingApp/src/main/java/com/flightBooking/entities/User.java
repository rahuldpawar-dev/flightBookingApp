package com.flightBooking.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@AttributeOverride(name = "id", column = @Column(name = "user_id"))
@NoArgsConstructor
@Getter
@Setter
@ToString(callSuper = true, exclude = "password")
public class User extends BaseEntity {
	
	@Column(length = 50)
    private String name;

    @Column(length = 80, unique = true)
    private String email;

    @Column(length = 300, nullable = false)
    private String password;

    @Column(length = 20)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Role role;
	
}
