package com.flightBooking.service;

import com.flightBooking.dto.PassengerDTO;
import com.flightBooking.entities.Passenger;

public class PassengerServiceImpl {

    public static PassengerDTO convertToDTO(Passenger p) {
        PassengerDTO dto = new PassengerDTO();
        dto.setPassengerId(p.getId());
        dto.setFullName(p.getFullName());
        dto.setAge(p.getAge());
        dto.setGender(p.getGender().name());
        dto.setSeatNumber(p.getSeatNumber());
        return dto;
    }
}
