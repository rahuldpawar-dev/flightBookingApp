import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { customerAPI } from '../services/api';
import { useAuth } from '../context/useAuth';
import toast from 'react-hot-toast';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const MyBookings = () => {
  const [booking, setBooking] = useState(null);
  const [allBookings, setAllBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAll, setShowAll] = useState(true);
  const { user } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user?.userId) return;
      try {
        setLoading(true);
        const response = await customerAPI.getUserBookings(user.userId);
        setAllBookings(response.data);
      } catch (error) {
        console.error('Failed to load bookings', error);
        toast.error('Failed to load bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const loadAllBookings = async () => {
    try {
      setLoading(true);
      const response = await customerAPI.getUserBookings(user.userId);
      setAllBookings(response.data);
    } catch (error) {
      console.error('Failed to load bookings', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const response = await customerAPI.getBooking(data.bookingId);
      setBooking(response.data);
      setShowAll(false);
    } catch (error) {
      console.error('Booking not found', error);
      toast.error(error.response?.data?.message || 'Booking not found');
      setBooking(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSendTicket = async (bookingId = booking?.bookingId) => {
    try {
      await customerAPI.sendTicket(bookingId);
      toast.success('Ticket sent to your email!');
    } catch (error) {
      console.error('Failed to send ticket', error);
      toast.error('Failed to send ticket');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }
    
    try {
      await customerAPI.cancelBooking(bookingId);
      toast.success('Booking cancelled successfully!');
      // Refresh bookings list
      if (showAll) {
        loadAllBookings();
      } else {
        setBooking(null);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Bookings</h1>
          <div className="flex gap-2">
            <button
              onClick={() => { setShowAll(true); setBooking(null); }}
              className={`px-4 py-2 rounded-md ${showAll ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              All Bookings
            </button>
            <button
              onClick={() => setShowAll(false)}
              className={`px-4 py-2 rounded-md ${!showAll ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white' : 'bg-gray-200 text-gray-700'}`}
            >
              Search by ID
            </button>
          </div>
        </div>

        {/* All Bookings View */}
        {showAll && (
          <div className="space-y-6">
            {loading && (
              <div className="text-center py-8">Loading your bookings...</div>
            )}

            {!loading && allBookings.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-xl text-gray-600">No bookings found</p>
              </div>
            )}

            {!loading && allBookings.length > 0 && (
              allBookings.map((booking) => (
                <Card key={booking.bookingId} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Booking #{booking.bookingId}</h3>
                      <p className="text-gray-600">{booking.flightNumber} • {booking.sourceAirport} → {booking.destinationAirport}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">₹{booking.totalAmount?.toLocaleString()}</p>
                      <div className="flex gap-2 mt-2">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          booking.bookingStatus === 'CONFIRMED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {booking.bookingStatus}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          booking.paymentStatus === 'PAID' ? 'bg-green-100 text-green-800' : 
                          booking.paymentStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {booking.paymentStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Departure</p>
                      <p className="font-medium">{new Date(booking.departureTime).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Booking Date</p>
                      <p className="font-medium">{new Date(booking.bookingDatetime).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <p className="font-medium mb-2">Passengers ({booking.passengers?.length})</p>
                    <div className="grid md:grid-cols-2 gap-2">
                      {booking.passengers?.map((passenger, index) => (
                        <div key={index} className="flex justify-between bg-gray-50 p-2 rounded">
                          <span>{passenger.fullName}</span>
                          <span className="font-medium">{passenger.seatNumber}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4 mt-4">
                    <div className="flex gap-2">
                      {booking.bookingStatus === 'CONFIRMED' && (
                        <button
                          onClick={() => handleSendTicket(booking.bookingId)}
                          className="flex-1 bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700"
                        >
                          📧 Resend Boarding Pass
                        </button>
                      )}
                      {booking.bookingStatus === 'CONFIRMED' && (
                        <button
                          onClick={() => handleCancelBooking(booking.bookingId)}
                          className="flex-1 bg-red-600 text-white py-2 rounded-md hover:bg-red-700"
                        >
                          ❌ Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Search Form */}
        {!showAll && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Find Your Booking</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-4">
              <input type="number" placeholder="Enter Booking ID" {...register('bookingId', { required: 'Booking ID is required' })} className="flex-1 px-3 py-2 border border-gray-300 rounded-md" />
              <Button type="submit">Search</Button>
            </form>
            {errors.bookingId && <p className="text-red-500 text-sm mt-2">{errors.bookingId.message}</p>}
          </div>
        )}

        {/* Single Booking Details */}
        {!showAll && booking && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Booking Details</h2>
            <p className="text-gray-600">Details view temporarily simplified.</p>
          </Card>
        )}

        {!showAll && booking === null && !loading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-600">Enter your booking ID to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;