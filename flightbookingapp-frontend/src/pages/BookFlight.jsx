import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaPlane, FaUser, FaCalendarAlt, FaCreditCard, FaLock } from 'react-icons/fa';
import { customerAPI } from '../services/api';
import { useAuth } from '../context/useAuth';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import toast from 'react-hot-toast';

const BookFlight = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const flight = location.state?.flight;

  const [bookingData, setBookingData] = useState({
    passengerName: `${user?.firstName || ''} ${user?.lastName || ''}`.trim(),
    passengerAge: '',
    passengerGender: '',
    seatPreference: 'ECONOMY',
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);

  if (!flight) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20 flex items-center justify-center">
        <Card variant="premium" className="text-center max-w-md">
          <FaPlane className="text-6xl text-slate-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-4">No Flight Selected</h2>
          <p className="text-slate-600 mb-6">Please select a flight to continue with booking.</p>
          <Button variant="primary" onClick={() => navigate('/flights')}>
            Browse Flights
          </Button>
        </Card>
      </div>
    );
  }

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const booking = {
        flightId: flight.flightId,
        passengerName: bookingData.passengerName,
        passengerAge: parseInt(bookingData.passengerAge),
        passengerGender: bookingData.passengerGender,
        seatPreference: bookingData.seatPreference,
        specialRequests: bookingData.specialRequests || null
      };

      const response = await customerAPI.bookFlight(booking);
      toast.success('Flight booked successfully!');
      navigate('/booking-confirmation', { 
        state: { 
          booking: response.data,
          flight: flight 
        } 
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = flight.basePrice;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold font-display mb-4">
              Complete Your <span className="gradient-text">Booking</span>
            </h1>
            <p className="text-xl text-slate-600">
              You're just one step away from your journey
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card variant="premium" className="animate-slide-up">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mr-4">
                    <FaUser className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Passenger Details</h2>
                    <p className="text-slate-600">Please provide accurate information</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      type="text"
                      value={bookingData.passengerName}
                      onChange={(e) => handleInputChange('passengerName', e.target.value)}
                      placeholder="Enter full name"
                      required
                    />
                    <Input
                      label="Age"
                      type="number"
                      value={bookingData.passengerAge}
                      onChange={(e) => handleInputChange('passengerAge', e.target.value)}
                      placeholder="Enter age"
                      min="1"
                      max="120"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Gender
                      </label>
                      <select
                        value={bookingData.passengerGender}
                        onChange={(e) => handleInputChange('passengerGender', e.target.value)}
                        className="input"
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Seat Preference
                      </label>
                      <select
                        value={bookingData.seatPreference}
                        onChange={(e) => handleInputChange('seatPreference', e.target.value)}
                        className="input"
                      >
                        <option value="ECONOMY">Economy</option>
                        <option value="BUSINESS">Business</option>
                        <option value="FIRST">First Class</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      value={bookingData.specialRequests}
                      onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                      placeholder="Any special requirements or requests..."
                      rows="3"
                      className="input resize-none"
                    />
                  </div>

                  {/* Terms */}
                  <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
                    <input
                      type="checkbox"
                      required
                      className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 mt-1"
                    />
                    <div className="text-sm text-slate-600">
                      <p>
                        I agree to the{' '}
                        <a href="/terms" className="text-primary-600 hover:text-primary-700 font-medium">
                          Terms & Conditions
                        </a>{' '}
                        and{' '}
                        <a href="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">
                          Privacy Policy
                        </a>
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={loading}
                    icon={<FaCreditCard />}
                  >
                    Proceed to Payment
                  </Button>
                </form>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card variant="premium" className="sticky top-24 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-primary-500 rounded-xl flex items-center justify-center mr-4">
                    <FaPlane className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Flight Summary</h3>
                    <p className="text-slate-600">Review your selection</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Flight</span>
                    <span className="font-semibold">{flight.flightNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Airline</span>
                    <span className="font-semibold">{flight.airline}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Route</span>
                    <span className="font-semibold">
                      {flight.sourceAirportCode} → {flight.destinationAirportCode}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Seat Class</span>
                    <span className="font-semibold capitalize">{bookingData.seatPreference.toLowerCase()}</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 mb-6">
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-semibold">Total Amount</span>
                    <span className="font-bold text-2xl text-accent-600">
                      ₹{totalPrice?.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    Includes all taxes and fees
                  </p>
                </div>

                {/* Security Badge */}
                <div className="flex items-center justify-center p-4 bg-green-50 rounded-xl">
                  <FaLock className="text-green-600 mr-2" />
                  <span className="text-sm text-green-700 font-medium">
                    Secure & Protected Payment
                  </span>
                </div>

                {/* Features */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center text-sm text-slate-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span>Free cancellation within 24 hours</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span>Instant booking confirmation</span>
                  </div>
                  <div className="flex items-center text-sm text-slate-600">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    <span>24/7 customer support</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookFlight;