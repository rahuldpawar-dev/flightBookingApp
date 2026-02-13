package com.flightBooking.service;

import java.util.List;

public interface SeatService {
    List<String> getOccupiedSeats(Long scheduleId);
}