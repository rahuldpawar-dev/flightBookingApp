import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaPlane, FaCalendarAlt, FaUser, FaDownload, FaShare } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, flight } = location.state || {};

  if (!booking || !flight) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20 flex items-center justify-center">
        <Card variant="premium" className="text-center max-w-md">
          <FaPlane className="text-6xl text-slate-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-4">Booking Not Found</h2>
          <p className="text-slate-600 mb-6">We couldn't find your booking details.</p>
          <Button variant="primary" onClick={() => navigate('/my-bookings')}>
            View My Bookings
          </Button>
        </Card>
      </div>
    );
  }

  const handleDownloadTicket = () => {
    // Implement ticket download functionality
    toast.success('Ticket download started');
  };

  const handleShareBooking = () => {
    // Implement sharing functionality
    if (navigator.share) {
      navigator.share({
        title: 'Flight Booking Confirmation',
        text: `My flight booking ${booking.bookingReference} is confirmed!`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      toast.success('Booking link copied to clipboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCheckCircle className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Booking <span className="gradient-text">Confirmed!</span>
            </h1>
            <p className="text-xl text-slate-600 mb-6">
              Your flight has been successfully booked. Get ready for your journey!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                icon={<FaDownload />}
                onClick={handleDownloadTicket}
              >
                Download Ticket
              </Button>
              <Button
                variant="outline"
                icon={<FaShare />}
                onClick={handleShareBooking}
              >
                Share Booking
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Booking Details */}
            <Card variant="premium" className="animate-slide-up">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mr-4">
                  <FaPlane className="text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Booking Details</h2>
                  <p className="text-slate-600">Reference: {booking.bookingReference}</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Flight Information */}
                <div className="bg-slate-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <FaPlane className="mr-2 text-primary-500" />
                    Flight Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Flight Number</span>
                      <p className="font-semibold">{flight.flightNumber}</p>
                    </div>
                    <div>
                      <span className="text-slate-500">Airline</span>
                      <p className="font-semibold">{flight.airline}</p>
                    </div>
                    <div>
                      <span className="text-slate-500">From</span>
                      <p className="font-semibold">{flight.sourceAirportCode}</p>
                    </div>
                    <div>
                      <span className="text-slate-500">To</span>
                      <p className="font-semibold">{flight.destinationAirportCode}</p>
                    </div>
                  </div>
                </div>

                {/* Passenger Information */}
                <div className="bg-slate-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <FaUser className="mr-2 text-secondary-500" />
                    Passenger Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500">Name</span>
                      <p className="font-semibold">{booking.passengerName}</p>
                    </div>
                    <div>
                      <span className="text-slate-500">Age</span>
                      <p className="font-semibold">{booking.passengerAge} years</p>
                    </div>
                    <div>
                      <span className="text-slate-500">Gender</span>
                      <p className="font-semibold capitalize">{booking.passengerGender?.toLowerCase()}</p>
                    </div>
                    <div>
                      <span className="text-slate-500">Seat Class</span>
                      <p className="font-semibold capitalize">{booking.seatPreference?.toLowerCase()}</p>
                    </div>
                  </div>
                  {booking.specialRequests && (
                    <div className="mt-4">
                      <span className="text-slate-500">Special Requests</span>
                      <p className="font-semibold">{booking.specialRequests}</p>
                    </div>
                  )}
                </div>

                {/* Booking Status */}
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <FaCalendarAlt className="mr-2 text-green-500" />
                    Booking Status
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">Status</p>
                      <p className="font-semibold text-green-600 capitalize">
                        {booking.bookingStatus?.toLowerCase() || 'Confirmed'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Booked On</p>
                      <p className="font-semibold">
                        {new Date(booking.bookingDate || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Important Information */}
            <div className="space-y-6">
              {/* Payment Summary */}
              <Card variant="premium" className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="text-xl font-bold mb-4">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Base Fare</span>
                    <span className="font-semibold">₹{flight.basePrice?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Taxes & Fees</span>
                    <span className="font-semibold">₹0</span>
                  </div>
                  <div className="border-t border-slate-200 pt-3">
                    <div className="flex justify-between text-lg">
                      <span className="font-bold">Total Paid</span>
                      <span className="font-bold text-accent-600">
                        ₹{flight.basePrice?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Next Steps */}
              <Card className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <h3 className="text-xl font-bold mb-4">What's Next?</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-semibold">Check-in Online</p>
                      <p className="text-sm text-slate-600">Available 24 hours before departure</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-semibold">Arrive Early</p>
                      <p className="text-sm text-slate-600">Reach airport 2 hours before domestic flights</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-semibold">Carry Valid ID</p>
                      <p className="text-sm text-slate-600">Government-issued photo ID required</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Contact Support */}
              <Card className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <h3 className="text-xl font-bold mb-4">Need Help?</h3>
                <p className="text-slate-600 mb-4">
                  Our customer support team is available 24/7 to assist you.
                </p>
                <div className="space-y-3">
                  <Button variant="outline" fullWidth>
                    Contact Support
                  </Button>
                  <Button variant="ghost" fullWidth>
                    Manage Booking
                  </Button>
                </div>
              </Card>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-12 text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/my-bookings')}
              >
                View All Bookings
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/flights')}
              >
                Book Another Flight
              </Button>
            </div>
            <p className="text-sm text-slate-500">
              A confirmation email has been sent to your registered email address.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;