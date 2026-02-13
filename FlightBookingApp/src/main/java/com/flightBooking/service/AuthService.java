package com.flightBooking.service;

import com.flightBooking.dto.RegisterRequest;
import com.flightBooking.dto.LoginRequest;
import com.flightBooking.dto.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
