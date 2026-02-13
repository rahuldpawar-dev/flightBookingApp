package com.flightBooking.controller;

import com.flightBooking.dto.AirportDTO;
import com.flightBooking.dto.ApiResponse;
import com.flightBooking.service.AirportService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/admin/airports")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class AirportController {

    private final AirportService airportService;

    @PostMapping
    public AirportDTO addAirport(@Valid @RequestBody AirportDTO dto) {
        return airportService.addAirport(dto);
    }

    @GetMapping
    public List<AirportDTO> getAllAirports() {
        return airportService.getAllAirports();
    }

    @PutMapping("/{id}")
    public AirportDTO updateAirport(@PathVariable Long id,
                                    @Valid @RequestBody AirportDTO dto) {
        return airportService.updateAirport(id, dto);
    }

    @DeleteMapping("/{id}")
    public ApiResponse deleteAirport(@PathVariable Long id) {
        String msg = airportService.deleteAirport(id);
        return new ApiResponse(msg, "SUCCESS", LocalDateTime.now());
    }
}
