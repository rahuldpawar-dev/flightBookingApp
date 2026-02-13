# Flight Booking App - Frontend

A React + Vite frontend application for the Flight Booking System.

## Features

### Public Features
- **Home Page**: Flight search interface with airport selection
- **Flight Listing**: View all flights or search by source/destination
- **User Authentication**: Login and registration

### Customer Features
- **Flight Booking**: Multi-passenger booking with automatic seat assignment
- **Payment Processing**: Simple payment integration
- **Booking Management**: View booking details by booking ID
- **Email Tickets**: Receive boarding passes via email

### Admin Features
- **Airport Management**: Add, view, and delete airports
- **Flight Management**: Add new flights with route and pricing
- **Schedule Management**: Create flight schedules with timing and availability

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications

## API Integration

The frontend integrates with all backend endpoints:

### Authentication APIs
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Public APIs
- `GET /api/flights` - Get all flights
- `GET /api/flights/search` - Search flights by route
- `GET /api/public/airports` - Get all airports

### Admin APIs
- `POST /api/admin/airports` - Add airport
- `DELETE /api/admin/airports/{id}` - Delete airport
- `POST /api/admin/flights` - Add flight
- `POST /api/admin/schedules` - Add schedule
- `GET /api/admin/schedules/flight/{flightId}` - Get schedules

### Customer APIs
- `POST /api/bookings` - Create booking
- `GET /api/bookings/{id}` - Get booking details
- `POST /api/payments/{bookingId}` - Make payment
- `POST /api/tickets/send/{bookingId}` - Send ticket email

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Configuration

- **Backend URL**: Update `API_BASE_URL` in `src/services/api.js` if needed
- **Default**: `http://localhost:8080/api`

## User Roles

### Admin User
- Access to admin dashboard
- Manage airports, flights, and schedules
- Cannot book flights

### Customer User
- Can search and book flights
- View booking details
- Make payments and receive tickets
- Cannot access admin features

## Key Components

- **AuthContext**: Manages user authentication state
- **ProtectedRoute**: Role-based route protection
- **API Service**: Centralized API calls with token management
- **Form Validation**: Comprehensive input validation
- **Responsive Design**: Mobile-friendly interface

## Development Notes

- JWT tokens are stored in localStorage
- Automatic token attachment to API requests
- Role-based navigation and access control
- Toast notifications for user feedback
- Form validation with error handling

## Backend Integration

Ensure your Spring Boot backend is running on `http://localhost:8080` with:
- CORS enabled for `http://localhost:3000`
- JWT authentication configured
- All entities and endpoints properly set up