package com.flightBooking.service;

import com.flightBooking.repository.PassengerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SeatServiceImpl implements SeatService {

    private final PassengerRepository passengerRepository;

    @Override
    public List<String> getOccupiedSeats(Long scheduleId) {
        return passengerRepository.findOccupiedSeatsByScheduleId(scheduleId);
    }
}