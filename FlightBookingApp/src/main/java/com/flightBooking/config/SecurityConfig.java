package com.flightBooking.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

import com.flightBooking.security.JwtFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;
    
    @Autowired
    private CorsConfigurationSource corsConfigurationSource;

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http.csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsConfigurationSource))
            .sessionManagement(sess ->
                    sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .authorizeHttpRequests(auth -> auth

                // ✅ OPTIONS requests for CORS (must be first)
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                
                // ✅ PUBLIC (NO LOGIN)
                .requestMatchers(
                        "/api/auth/**",
                        "/api/public/**",
                        "/v3/api-docs/**",
                        "/swagger-ui/**",
                        "/swagger-ui.html"
                ).permitAll()

                // ✅ PUBLIC: view/search flights
                .requestMatchers(HttpMethod.GET, "/api/flights/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/airports/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/schedules/**").permitAll()

                // ✅ ADMIN-ONLY: all admin APIs
                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                // ✅ PUBLIC: razorpay for dummy testing
                .requestMatchers("/api/razorpay/**").permitAll()
                
                // ✅ PUBLIC: seats for seat selection (GET only)
                .requestMatchers(HttpMethod.GET, "/api/seats/**").permitAll()
                
                // ✅ CUSTOMER-ONLY: bookings, payments, tickets, other seat operations
                .requestMatchers("/api/bookings/**").hasRole("CUSTOMER")
                .requestMatchers("/api/payments/**").hasRole("CUSTOMER")
                .requestMatchers("/api/tickets/**").hasRole("CUSTOMER")
                .requestMatchers(HttpMethod.POST, "/api/seats/**").hasRole("CUSTOMER")
                .requestMatchers(HttpMethod.PUT, "/api/seats/**").hasRole("CUSTOMER")
                .requestMatchers(HttpMethod.DELETE, "/api/seats/**").hasRole("CUSTOMER")

                // ✅ ANYTHING ELSE → LOGIN REQUIRED
                .anyRequest().authenticated()
            );

        // Add JWT filter before UsernamePasswordAuthenticationFilter
        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }



	@Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration config)
            throws Exception {
        return config.getAuthenticationManager();
    }
}
