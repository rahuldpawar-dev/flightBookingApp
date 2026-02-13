package com.flightBooking.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.flightBooking.dto.FlightDTO;
import com.flightBooking.service.FlightService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/flights")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PublicFlightController {

    private final FlightService flightService;

   
    @GetMapping
    public List<FlightDTO> getAllFlights() {
        return flightService.getAllFlights();
    }

   
    @GetMapping("/search")
    public List<FlightDTO> searchFlights(
            @RequestParam String source,
            @RequestParam String destination) {

        return flightService.searchFlights(source, destination);
    }
}
