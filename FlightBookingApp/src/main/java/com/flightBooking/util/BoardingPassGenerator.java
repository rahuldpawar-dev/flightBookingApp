package com.flightBooking.util;

import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;

import javax.imageio.ImageIO;

import org.springframework.stereotype.Component;

@Component
public class BoardingPassGenerator {

    public byte[] generateBoardingPass(String passengerName,
                                       String flightNumber,
                                       String source,
                                       String destination,
                                       String departure,
                                       String seat,
                                       String bookingId,
                                       byte[] qrCodeImage) {

        int width = 800;
        int height = 400;

        BufferedImage ticket = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = ticket.createGraphics();

        // Background Color
        g.setColor(new Color(240, 240, 240));
        g.fillRect(0, 0, width, height);

        // Title
        g.setColor(Color.DARK_GRAY);
        g.setFont(new Font("Arial", Font.BOLD, 30));
        g.drawString("✈ BOARDING PASS", 20, 40);

        // Passenger & Flight Info
        g.setFont(new Font("Arial", Font.PLAIN, 22));
        g.drawString("Passenger: " + passengerName, 20, 90);
        g.drawString("Flight: " + flightNumber, 20, 130);
        g.drawString("Booking ID: " + bookingId, 20, 170);
        g.drawString("From: " + source + "  →  " + destination, 20, 210);
        g.drawString("Departure: " + departure, 20, 250);
        g.drawString("Seat: " + seat, 20, 290);

        // QR Code Placement
        try {
            BufferedImage qrImg = ImageIO.read(new java.io.ByteArrayInputStream(qrCodeImage));
            g.drawImage(qrImg, 500, 80, 250, 250, null);
        } catch (Exception e) {
            // Log and continue; boarding pass still generated without QR
            org.slf4j.LoggerFactory.getLogger(BoardingPassGenerator.class).warn("QR Code not loaded: {}", e.getMessage());
        }

        g.dispose();

        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            ImageIO.write(ticket, "png", baos);
            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Failed generating boarding pass");
        }
    }
}
