package com.flightBooking.service;

import com.flightBooking.entities.Booking;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.BookingRepository;
import com.flightBooking.util.BoardingPassGenerator;
import com.flightBooking.util.QrCodeGenerator;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;
    private final BookingRepository bookingRepo;
    private final QrCodeGenerator qrCodeGenerator;
    private final BoardingPassGenerator boardingPassGenerator;

    @Override
    public void sendTicketEmail(Long bookingId) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

        // QR Code Text
        String qrText =
                "Booking ID: " + booking.getId() + "\n" +
                "Passenger: " + booking.getUser().getName() + "\n" +
                "Flight: " + booking.getSchedule().getFlight().getFlightNumber() + "\n" +
                "From: " + booking.getSchedule().getFlight().getSourceAirport().getCode() + "\n" +
                "To: " + booking.getSchedule().getFlight().getDestinationAirport().getCode() + "\n" +
                "Departure: " + booking.getSchedule().getDepartureDatetime().toString();

        // Create QR Code
        byte[] qrImage = qrCodeGenerator.generateQRCode(qrText, 300, 300);

        // Create Boarding Pass PNG
        byte[] boardingPass = boardingPassGenerator.generateBoardingPass(
                booking.getUser().getName(),
                booking.getSchedule().getFlight().getFlightNumber(),
                booking.getSchedule().getFlight().getSourceAirport().getCode(),
                booking.getSchedule().getFlight().getDestinationAirport().getCode(),
                booking.getSchedule().getDepartureDatetime().toString(),
                "Auto-Seat",
                booking.getId().toString(),
                qrImage
        );

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(booking.getUser().getEmail());
            helper.setSubject("Your Boarding Pass - Booking #" + booking.getId());
            helper.setText(
                    "<h2>Your Boarding Pass</h2>" +
                    "<p>Your ticket is attached as PNG.</p>",
                    true
            );

            helper.addAttachment("boarding-pass.png",
                    () -> new java.io.ByteArrayInputStream(boardingPass));

            mailSender.send(message);

        } catch (Exception e) {
            throw new RuntimeException("Email sending failed: " + e.getMessage());
        }
    }
}
