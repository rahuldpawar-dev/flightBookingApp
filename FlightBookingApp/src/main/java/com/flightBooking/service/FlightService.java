package com.flightBooking.service;

import com.flightBooking.dto.FlightDTO;
import java.util.List;

public interface FlightService {

    FlightDTO addFlight(FlightDTO dto);

    List<FlightDTO> getAllFlights();

    List<FlightDTO> searchFlights(String sourceCode, String destCode);
    
    FlightDTO updateFlight(Long id, FlightDTO dto);

    String deleteFlight(Long id);
}
