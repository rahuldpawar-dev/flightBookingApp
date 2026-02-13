package com.flightBooking.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.flightBooking.dto.BookingDTO;
import com.flightBooking.dto.CreateBookingRequest;
import com.flightBooking.dto.PassengerDTO;
import com.flightBooking.entities.Booking;
import com.flightBooking.entities.BookingStatus;
import com.flightBooking.entities.FlightSchedule;
import com.flightBooking.entities.Gender;
import com.flightBooking.entities.Passenger;
import com.flightBooking.entities.PaymentStatus;
import com.flightBooking.entities.User;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.BookingRepository;
import com.flightBooking.repository.FlightScheduleRepository;
import com.flightBooking.repository.PassengerRepository;
import com.flightBooking.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepo;
    private final UserRepository userRepo;
    private final FlightScheduleRepository scheduleRepo;
    private final PassengerRepository passengerRepo;

    // ----------------------------------------
    // SEAT ALGORITHM → 1A, 1B, ... 2A, 2B ...
    // ----------------------------------------
    private String generateSeatNumber(int index) {
        int seatsPerRow = 6;
        char[] seatLetters = {'A', 'B', 'C', 'D', 'E', 'F'};

        int rowNumber = (index / seatsPerRow) + 1;
        char seatLetter = seatLetters[index % seatsPerRow];

        return rowNumber + String.valueOf(seatLetter);
    }

    @Override
    @Transactional
    public BookingDTO createBooking(CreateBookingRequest req) {

        User user = userRepo.findById(req.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        FlightSchedule schedule = scheduleRepo.findById(req.getScheduleId())
                .orElseThrow(() -> new ResourceNotFoundException("Schedule not found"));

        int passengerCount = req.getPassengers().size();

        // Seat availability check
        if (schedule.getAvailableSeats() < passengerCount) {
            throw new IllegalArgumentException("Not enough seats available for this schedule");
        }

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setSchedule(schedule);
        booking.setBookingDatetime(LocalDateTime.now());

        // Dynamic pricing based on number of passengers
        booking.setTotalAmount(schedule.getFlight().getBasePrice() * passengerCount);

        booking.setPaymentStatus(PaymentStatus.PENDING);
        booking.setBookingStatus(BookingStatus.CONFIRMED);

        Booking savedBooking = bookingRepo.save(booking);

        // ---------------------------
        // VALIDATE SEAT AVAILABILITY
        // ---------------------------
        List<String> requestedSeats = new ArrayList<>();
        for (PassengerDTO p : req.getPassengers()) {
            if (p.getSeatNumber() != null && !p.getSeatNumber().isEmpty()) {
                requestedSeats.add(p.getSeatNumber());
            }
        }
        
        // Check for seat conflicts if seats are provided
        if (!requestedSeats.isEmpty()) {
            List<String> occupiedSeats = passengerRepo.findOccupiedSeatsByScheduleId(schedule.getId());
            for (String requestedSeat : requestedSeats) {
                if (occupiedSeats.contains(requestedSeat)) {
                    throw new IllegalArgumentException("Seat " + requestedSeat + " is already occupied");
                }
            }
        }

        // ---------------------------
        // SAVE PASSENGERS WITH SEATS
        // ---------------------------
        List<Passenger> savedPassengers = new ArrayList<>();

        for (PassengerDTO p : req.getPassengers()) {

            Passenger passenger = new Passenger();
            passenger.setFullName(p.getFullName());
            passenger.setAge(p.getAge());
            passenger.setGender(Gender.valueOf(p.getGender().toUpperCase()));

            // Use provided seat number or auto-assign if not provided
            if (p.getSeatNumber() != null && !p.getSeatNumber().isEmpty()) {
                passenger.setSeatNumber(p.getSeatNumber());
            } else {
                // Fallback to auto-assignment for backward compatibility
                passenger.setSeatNumber(generateSeatNumber(savedPassengers.size()));
            }

            passenger.setBooking(savedBooking);
            savedPassengers.add(passengerRepo.save(passenger));
        }

        savedBooking.setPassengers(savedPassengers);

        // ✅ Decrement available seats in schedule
        schedule.setAvailableSeats(schedule.getAvailableSeats() - passengerCount);
        scheduleRepo.save(schedule);

        // ---------------------------
        // RETURN RESPONSE DTO
        // ---------------------------
        BookingDTO dto = new BookingDTO();
        dto.setBookingId(savedBooking.getId());
        dto.setUserId(savedBooking.getUser().getId());
        dto.setScheduleId(savedBooking.getSchedule().getId());
        dto.setBookingDatetime(savedBooking.getBookingDatetime().toString());
        dto.setTotalAmount(savedBooking.getTotalAmount());
        dto.setPaymentStatus(savedBooking.getPaymentStatus().name());
        dto.setBookingStatus(savedBooking.getBookingStatus().name());

        dto.setPassengers(
                savedPassengers.stream()
                        .map(PassengerServiceImpl::convertToDTO)
                        .collect(Collectors.toList())
        );

        return dto;
    }

    @Override
    public BookingDTO getBooking(Long id) {

        Booking booking = bookingRepo.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        BookingDTO dto = new BookingDTO();
        dto.setBookingId(booking.getId());
        dto.setUserId(booking.getUser().getId());
        dto.setScheduleId(booking.getSchedule().getId());
        dto.setBookingDatetime(booking.getBookingDatetime().toString());
        dto.setTotalAmount(booking.getTotalAmount());
        dto.setPaymentStatus(booking.getPaymentStatus().name());
        dto.setBookingStatus(booking.getBookingStatus().name());

        // Handle passengers safely
        if (booking.getPassengers() != null) {
            dto.setPassengers(
                    booking.getPassengers().stream()
                            .map(PassengerServiceImpl::convertToDTO)
                            .collect(Collectors.toList())
            );
        } else {
            dto.setPassengers(new ArrayList<>());
        }

        return dto;
    }
    
    @Override
    public List<BookingDTO> getUserBookings(Long userId) {
        List<Booking> bookings = bookingRepo.findByUserIdWithDetails(userId);
        
        return bookings.stream().map(booking -> {
            BookingDTO dto = new BookingDTO();
            dto.setBookingId(booking.getId());
            dto.setUserId(booking.getUser().getId());
            dto.setScheduleId(booking.getSchedule().getId());
            dto.setBookingDatetime(booking.getBookingDatetime().toString());
            dto.setTotalAmount(booking.getTotalAmount());
            dto.setPaymentStatus(booking.getPaymentStatus().name());
            dto.setBookingStatus(booking.getBookingStatus().name());
            
            // Add flight details
            dto.setFlightNumber(booking.getSchedule().getFlight().getFlightNumber());
            dto.setSourceAirport(booking.getSchedule().getFlight().getSourceAirport().getCode());
            dto.setDestinationAirport(booking.getSchedule().getFlight().getDestinationAirport().getCode());
            dto.setDepartureTime(booking.getSchedule().getDepartureDatetime().toString());
            
            if (booking.getPassengers() != null) {
                dto.setPassengers(
                        booking.getPassengers().stream()
                                .map(PassengerServiceImpl::convertToDTO)
                                .collect(Collectors.toList())
                );
            } else {
                dto.setPassengers(new ArrayList<>());
            }
            
            return dto;
        }).collect(Collectors.toList());
    }
    
    @Override
    @Transactional
    public void updatePaymentStatus(Long bookingId, String status) {
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        
        try {
            PaymentStatus paymentStatus = PaymentStatus.valueOf(status.toUpperCase());
            booking.setPaymentStatus(paymentStatus);
            bookingRepo.save(booking);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid payment status: " + status);
        }
    }
    
    @Override
    @Transactional
    public void cancelBooking(Long bookingId) {
        // Simply mark booking as cancelled without complex updates
        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        
        // Only allow cancellation if booking is not already cancelled
        if (booking.getBookingStatus() == BookingStatus.CANCELLED) {
            throw new IllegalStateException("Booking is already cancelled");
        }
        
        // Update booking status to cancelled only
        booking.setBookingStatus(BookingStatus.CANCELLED);
        bookingRepo.save(booking);
    }
}
