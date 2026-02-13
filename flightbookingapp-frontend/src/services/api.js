import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Public endpoints that don't need authentication
const publicEndpoints = ['/auth/', '/public/', '/flights', '/schedules/flight/', '/seats/occupied', '/razorpay/'];

// Check if endpoint is public (more specific matching)
const isPublicEndpoint = (url) => {
  // Admin endpoints are never public
  if (url.includes('/admin/')) return false;
  
  // Check other public patterns
  return publicEndpoints.some(endpoint => url.includes(endpoint));
};

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  const isPublic = isPublicEndpoint(config.url);
  
  if (token && !isPublic) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config.url.includes('/auth/')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    if (error.response?.status === 403) {
      console.error('Access forbidden - insufficient permissions');
    }
    if (error.response?.status >= 500) {
      console.error('Server error:', error.response.data);
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// Public APIs
export const publicAPI = {
  getAllFlights: () => api.get('/flights'),
  searchFlights: (source, destination) => 
    api.get(`/flights/search?source=${source}&destination=${destination}`),
  getAllAirports: () => api.get('/public/airports'),
};

// Admin APIs
export const adminAPI = {
  // Airports
  addAirport: (data) => api.post('/admin/airports', data),
  getAllAirports: () => api.get('/admin/airports'),
  updateAirport: (id, data) => api.put(`/admin/airports/${id}`, data),
  deleteAirport: (id) => api.delete(`/admin/airports/${id}`),
  
  // Flights
  addFlight: (data) => api.post('/admin/flights', data),
  getAllFlights: () => api.get('/admin/flights'),
  updateFlight: (id, data) => api.put(`/admin/flights/${id}`, data),
  deleteFlight: (id) => api.delete(`/admin/flights/${id}`),
  
  // Schedules
  addSchedule: (data) => api.post('/admin/schedules', data),
  getSchedulesByFlight: (flightId) => api.get(`/admin/schedules/flight/${flightId}`),
  updateSchedule: (id, data) => api.put(`/admin/schedules/${id}`, data),
  deleteSchedule: (id) => api.delete(`/admin/schedules/${id}`),
};

// Public schedule API for customers
export const scheduleAPI = {
  getSchedulesByFlight: (flightId) => api.get(`/schedules/flight/${flightId}`),
};

// Customer APIs
export const customerAPI = {
  createBooking: (data) => api.post('/bookings', data),
  getBooking: (id) => api.get(`/bookings/${id}`),
  getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
  makePayment: (bookingId, provider) => 
    api.post(`/payments/${bookingId}?provider=${provider}`),
  sendTicket: (bookingId) => api.post(`/tickets/send/${bookingId}`),
  updatePaymentStatus: (bookingId, status) => 
    api.put(`/payment-status/update/${bookingId}?status=${status}`),
  cancelBooking: (bookingId) => api.put(`/bookings/cancel/${bookingId}`),
};



// Seat APIs
export const seatAPI = {
  getOccupiedSeats: (scheduleId) => api.get(`/seats/occupied/${scheduleId}`),
};

// Razorpay APIs (Dummy for evaluation)
export const razorpayAPI = {
  createOrder: (data) => api.post('/razorpay/create-order', data),
  verifyPayment: (data) => api.post('/razorpay/verify-payment', data),
};

export default api;