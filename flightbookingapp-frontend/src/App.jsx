import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Flights from './pages/Flights';
import BookFlight from './pages/BookFlight';
import BookingConfirmation from './pages/BookingConfirmation';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/20">
          <Navbar />
          
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/flights" element={<Flights />} />
              <Route path="/about" element={<About />} />

              {/* Customer Only Routes */}
              <Route 
                path="/book-flight" 
                element={
                  <ProtectedRoute customerOnly>
                    <BookFlight />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/booking-confirmation" 
                element={
                  <ProtectedRoute customerOnly>
                    <BookingConfirmation />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/my-bookings" 
                element={
                  <ProtectedRoute customerOnly>
                    <MyBookings />
                  </ProtectedRoute>
                } 
              />

              {/* Admin Only Routes */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />

              {/* 404 Route */}
              <Route path="*" element={
                <div className="flex justify-center items-center min-h-screen pt-20">
                  <div className="text-center card-premium p-12 max-w-md mx-4">
                    <div className="text-6xl mb-4">✈️</div>
                    <h1 className="text-4xl font-bold text-neutral-800 mb-4 font-display">404</h1>
                    <p className="text-xl text-neutral-600 mb-6">Oops! This flight route doesn't exist</p>
                    <button 
                      onClick={() => window.history.back()}
                      className="btn-primary"
                    >
                      Go Back
                    </button>
                  </div>
                </div>
              } />
            </Routes>
          </main>

          {/* Enhanced Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'white',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                padding: '16px',
                fontSize: '14px',
                fontWeight: '500'
              },
              success: {
                duration: 3000,
                style: {
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none'
                },
                iconTheme: {
                  primary: 'white',
                  secondary: '#10b981'
                }
              },
              error: {
                duration: 5000,
                style: {
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: 'white',
                  border: 'none'
                },
                iconTheme: {
                  primary: 'white',
                  secondary: '#ef4444'
                }
              },
              loading: {
                style: {
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none'
                }
              }
            }}
          />

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;