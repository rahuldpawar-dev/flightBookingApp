package com.flightBooking.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.flightBooking.dto.FlightScheduleDTO;
import com.flightBooking.entities.Flight;
import com.flightBooking.entities.FlightSchedule;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.FlightRepository;
import com.flightBooking.repository.FlightScheduleRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FlightScheduleServiceImpl implements FlightScheduleService {

    private final FlightScheduleRepository scheduleRepo;
    private final FlightRepository flightRepo;
    private final ModelMapper mapper;

    @Override
    public FlightScheduleDTO addSchedule(FlightScheduleDTO dto) {

        Flight flight = flightRepo.findById(dto.getFlightId())
                .orElseThrow(() -> new ResourceNotFoundException("Flight not found"));

        FlightSchedule schedule = new FlightSchedule();
        schedule.setFlight(flight);
        schedule.setDepartureDatetime(dto.getDepartureDatetime());
        schedule.setArrivalDatetime(dto.getArrivalDatetime());
        schedule.setAvailableSeats(dto.getAvailableSeats());
        schedule.setStatus(dto.getStatus());   // ✅ enum directly

        FlightSchedule saved = scheduleRepo.save(schedule);

        FlightScheduleDTO response = mapper.map(saved, FlightScheduleDTO.class);
        response.setScheduleId(saved.getId());
        response.setFlightId(flight.getId());
        response.setFlightNumber(flight.getFlightNumber());
        response.setStatus(saved.getStatus());

        return response;
    }

    @Override
    public List<FlightScheduleDTO> getSchedulesByFlight(Long flightId) {
        return scheduleRepo.findByFlightId(flightId)
                .stream()
                .map(s -> {
                    FlightScheduleDTO dto = mapper.map(s, FlightScheduleDTO.class);
                    dto.setScheduleId(s.getId());
                    dto.setFlightId(s.getFlight().getId());
                    dto.setFlightNumber(s.getFlight().getFlightNumber());
                    dto.setStatus(s.getStatus());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public FlightScheduleDTO updateSchedule(Long id, FlightScheduleDTO dto) {
        FlightSchedule schedule = scheduleRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Schedule not found"));

        schedule.setDepartureDatetime(dto.getDepartureDatetime());
        schedule.setArrivalDatetime(dto.getArrivalDatetime());
        schedule.setAvailableSeats(dto.getAvailableSeats());
        schedule.setStatus(dto.getStatus());

        FlightSchedule updated = scheduleRepo.save(schedule);

        FlightScheduleDTO response = mapper.map(updated, FlightScheduleDTO.class);
        response.setScheduleId(updated.getId());
        response.setFlightId(updated.getFlight().getId());
        response.setFlightNumber(updated.getFlight().getFlightNumber());
        response.setStatus(updated.getStatus());

        return response;
    }

    @Override
    public String deleteSchedule(Long id) {
        FlightSchedule schedule = scheduleRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Schedule not found"));

        scheduleRepo.delete(schedule);
        return "Schedule deleted successfully";
    }
}
