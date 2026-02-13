package com.flightBooking.service;

import com.flightBooking.dto.AirportDTO;
import java.util.List;

public interface AirportService {

    AirportDTO addAirport(AirportDTO dto);

    List<AirportDTO> getAllAirports();

    AirportDTO updateAirport(Long id, AirportDTO dto);

    String deleteAirport(Long id);
}
