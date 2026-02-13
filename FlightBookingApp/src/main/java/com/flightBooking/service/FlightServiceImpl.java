package com.flightBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.flightBooking.dto.FlightDTO;
import com.flightBooking.entities.Airport;
import com.flightBooking.entities.Flight;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.AirportRepository;
import com.flightBooking.repository.FlightRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FlightServiceImpl implements FlightService {
	
    private final FlightRepository flightRepo;
    private final AirportRepository airportRepo;
    private final ModelMapper mapper;

    @Override
    public FlightDTO addFlight(FlightDTO dto) {

        Airport source = airportRepo.findByCode(dto.getSourceAirportCode())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid Source Code"));

        Airport destination = airportRepo.findByCode(dto.getDestinationAirportCode())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid Destination Code"));

        Flight flight = new Flight();
        flight.setFlightNumber(dto.getFlightNumber());
        flight.setAirline(dto.getAirline());
        flight.setBasePrice(dto.getBasePrice());
        flight.setTotalSeats(dto.getTotalSeats());
        flight.setSourceAirport(source);
        flight.setDestinationAirport(destination);

        Flight saved = flightRepo.save(flight);

        FlightDTO response = mapper.map(saved, FlightDTO.class);
        response.setFlightId(saved.getId());

        return response;
    }

    @Override
    public List<FlightDTO> getAllFlights() {

        return flightRepo.findAll()
                .stream()
                .map(f -> {
                    FlightDTO dto = mapper.map(f, FlightDTO.class);
                    dto.setFlightId(f.getId());
                    dto.setSourceAirportCode(f.getSourceAirport().getCode());
                    dto.setDestinationAirportCode(f.getDestinationAirport().getCode());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public List<FlightDTO> searchFlights(String sourceCode, String destCode) {

        return flightRepo
                .findBySourceAirport_CodeIgnoreCaseAndDestinationAirport_CodeIgnoreCase(sourceCode, destCode)
                .stream()
                .map(f -> {
                    FlightDTO dto = mapper.map(f, FlightDTO.class);
                    dto.setFlightId(f.getId());
                    dto.setSourceAirportCode(f.getSourceAirport().getCode());
                    dto.setDestinationAirportCode(f.getDestinationAirport().getCode());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public FlightDTO updateFlight(Long id, FlightDTO dto) {

        Flight flight = flightRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));

        Airport source = airportRepo.findByCode(dto.getSourceAirportCode())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid Source Airport Code"));

        Airport destination = airportRepo.findByCode(dto.getDestinationAirportCode())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid Destination Airport Code"));

        flight.setFlightNumber(dto.getFlightNumber());
        flight.setAirline(dto.getAirline());
        flight.setBasePrice(dto.getBasePrice());
        flight.setTotalSeats(dto.getTotalSeats());
        flight.setSourceAirport(source);
        flight.setDestinationAirport(destination);

        Flight updated = flightRepo.save(flight);

        return mapper.map(updated, FlightDTO.class);
    }

    @Override
    public String deleteFlight(Long id) {

        Flight flight = flightRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));

        flightRepo.delete(flight);

        return "Flight deleted successfully";
    }
}
