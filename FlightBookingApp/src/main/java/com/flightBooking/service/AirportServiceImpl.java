package com.flightBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.flightBooking.dto.AirportDTO;
import com.flightBooking.entities.Airport;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.AirportRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AirportServiceImpl implements AirportService {

    private final AirportRepository airportRepo;
    private final ModelMapper mapper;

    @Override
    public AirportDTO addAirport(AirportDTO dto) {

        // Map DTO to Entity
        Airport airport = mapper.map(dto, Airport.class);

        // Save entity to DB
        Airport saved = airportRepo.save(airport);

        // Map back to DTO
        AirportDTO response = mapper.map(saved, AirportDTO.class);

        // Manually set airportId 
        response.setAirportId(saved.getId());

        return response;
    }


    @Override
    public List<AirportDTO> getAllAirports() {
        return airportRepo.findAll()
                .stream()
                .map(a -> {
                    AirportDTO d = mapper.map(a, AirportDTO.class);
                    d.setAirportId(a.getId());  // manual mapping of id
                    return d;
                })
                .collect(Collectors.toList());
    }

    @Override
    public AirportDTO updateAirport(Long id, AirportDTO dto) {

        Airport airport = airportRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Airport not found"));

        mapper.map(dto, airport);

        Airport updated = airportRepo.save(airport);

        AirportDTO response = mapper.map(updated, AirportDTO.class);
        response.setAirportId(updated.getId());  // set ID manually
        
        return response;
    }

    @Override
    public String deleteAirport(Long id) {
        Airport airport = airportRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Airport not found"));

        airportRepo.delete(airport);
        return "Airport deleted successfully";
    }
}
