package com.flightBooking.controller;

import org.springframework.web.bind.annotation.*;

import com.flightBooking.dto.FlightDTO;
import com.flightBooking.service.FlightService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import java.util.List;

@RestController
@RequestMapping("/api/admin/flights")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class AdminFlightController {

    private final FlightService flightService;


    @PostMapping
    public FlightDTO addFlight(@RequestBody @Valid FlightDTO dto) {
        return flightService.addFlight(dto);
    }

   
    @GetMapping
    public List<FlightDTO> getAllFlights() {
        return flightService.getAllFlights();
    }

	
	@PutMapping("/{id}")
	public FlightDTO updateFlight(@PathVariable Long id, @RequestBody @Valid FlightDTO dto) {
		return flightService.updateFlight(id, dto);
	}
	
	
	@DeleteMapping("/{id}")
	public String deleteFlight(@PathVariable Long id) {
		return flightService.deleteFlight(id);
	}
}
