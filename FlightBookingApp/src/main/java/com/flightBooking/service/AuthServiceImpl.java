package com.flightBooking.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.flightBooking.dto.AuthResponse;
import com.flightBooking.dto.LoginRequest;
import com.flightBooking.dto.RegisterRequest;
import com.flightBooking.entities.Role;
import com.flightBooking.entities.User;
import com.flightBooking.exception.ResourceNotFoundException;
import com.flightBooking.repository.UserRepository;
import com.flightBooking.security.JwtUtil;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (userRepo.findByEmail(request.getEmail()).isPresent()) {
            return new AuthResponse("Email already exists", null, null, null, null);
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Encode password
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user.setPhone(request.getPhone());
        user.setRole(Role.CUSTOMER);

        User saved = userRepo.save(user);

        String token = jwtUtil.generateToken(saved);

        return new AuthResponse(
                "Registration Successful",
                saved.getId(),
                saved.getEmail(),
                saved.getRole().name(),
                token
        );
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        User user = userRepo.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid credentials"));

        // BCrypt password check
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new ResourceNotFoundException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user);

        return new AuthResponse(
                "Login Successful",
                user.getId(),
                user.getEmail(),
                user.getRole().name(),
                token
        );
    }
}
