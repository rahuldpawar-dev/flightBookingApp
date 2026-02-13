package com.flightBooking.service;

import com.flightBooking.dto.BookingDTO;
import com.flightBooking.dto.CreateBookingRequest;
import java.util.List;

public interface BookingService {

    BookingDTO createBooking(CreateBookingRequest req);

    BookingDTO getBooking(Long id);
    
    List<BookingDTO> getUserBookings(Long userId);
    
    void updatePaymentStatus(Long bookingId, String status);
    
    void cancelBooking(Long bookingId);
}