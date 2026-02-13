package com.flightBooking.controller;

import com.flightBooking.service.SeatService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class SeatController {

    private final SeatService seatService;

    @GetMapping("/occupied/{scheduleId}")
    public List<String> getOccupiedSeats(@PathVariable Long scheduleId) {
        return seatService.getOccupiedSeats(scheduleId);
    }
}