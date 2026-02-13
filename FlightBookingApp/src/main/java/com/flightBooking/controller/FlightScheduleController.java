package com.flightBooking.controller;

import com.flightBooking.dto.FlightScheduleDTO;
import com.flightBooking.service.FlightScheduleService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/schedules")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class FlightScheduleController {

    private final FlightScheduleService scheduleService;

    @PostMapping
    public FlightScheduleDTO addSchedule(@Valid @RequestBody FlightScheduleDTO dto) {
        return scheduleService.addSchedule(dto);
    }

    @GetMapping("/flight/{flightId}")
    public List<FlightScheduleDTO> getSchedules(@PathVariable Long flightId) {
        return scheduleService.getSchedulesByFlight(flightId);
    }

    @PutMapping("/{id}")
    public FlightScheduleDTO updateSchedule(@PathVariable Long id, @Valid @RequestBody FlightScheduleDTO dto) {
        return scheduleService.updateSchedule(id, dto);
    }

    @DeleteMapping("/{id}")
    public String deleteSchedule(@PathVariable Long id) {
        return scheduleService.deleteSchedule(id);
    }
}
