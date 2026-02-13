package com.flightBooking.service;

import com.flightBooking.dto.FlightScheduleDTO;
import java.util.List;

public interface FlightScheduleService {

    FlightScheduleDTO addSchedule(FlightScheduleDTO dto);

    List<FlightScheduleDTO> getSchedulesByFlight(Long flightId);
    
    FlightScheduleDTO updateSchedule(Long id, FlightScheduleDTO dto);
    
    String deleteSchedule(Long id);
}