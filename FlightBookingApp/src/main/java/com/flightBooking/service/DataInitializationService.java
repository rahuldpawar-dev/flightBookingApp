package com.flightBooking.service;

import com.flightBooking.entities.Airport;
import com.flightBooking.repository.AirportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DataInitializationService implements CommandLineRunner {

    private final AirportRepository airportRepository;

    @Override
    public void run(String... args) throws Exception {
        // Initialize airports if database is empty
        if (airportRepository.count() == 0) {
            initializeAirports();
        }
    }

    private void initializeAirports() {
        // Major Indian airports
        Airport[] airports = {
            new Airport("BOM", "Chhatrapati Shivaji Maharaj International Airport", "Mumbai", "India"),
            new Airport("DEL", "Indira Gandhi International Airport", "New Delhi", "India"),
            new Airport("BLR", "Kempegowda International Airport", "Bangalore", "India"),
            new Airport("MAA", "Chennai International Airport", "Chennai", "India"),
            new Airport("CCU", "Netaji Subhas Chandra Bose International Airport", "Kolkata", "India"),
            new Airport("HYD", "Rajiv Gandhi International Airport", "Hyderabad", "India"),
            new Airport("PNQ", "Pune Airport", "Pune", "India"),
            new Airport("AMD", "Sardar Vallabhbhai Patel International Airport", "Ahmedabad", "India"),
            new Airport("GOI", "Goa International Airport", "Goa", "India"),
            new Airport("JAI", "Jaipur International Airport", "Jaipur", "India")
        };

        for (Airport airport : airports) {
            airportRepository.save(airport);
        }
        
        org.slf4j.LoggerFactory.getLogger(DataInitializationService.class).info("✅ Initialized {} airports in database", airports.length);
    }
}