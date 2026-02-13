package com.flightBooking.controller;

import com.flightBooking.dto.FlightScheduleDTO;
import com.flightBooking.service.FlightScheduleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PublicScheduleController {

    private final FlightScheduleService scheduleService;

    @GetMapping("/flight/{flightId}")
    public List<FlightScheduleDTO> getSchedulesByFlight(@PathVariable Long flightId) {
        return scheduleService.getSchedulesByFlight(flightId);
    }
}