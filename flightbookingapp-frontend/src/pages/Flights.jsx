import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { publicAPI } from '../services/api';
import { useAuth } from '../context/useAuth';
import toast from 'react-hot-toast';
import { FaPlane, FaClock, FaUsers, FaMapMarkerAlt, FaArrowRight, FaStar, FaCalendarAlt, FaFilter, FaTimes } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Filter states
  const [selectedAirline, setSelectedAirline] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('price-asc');
  const [showFilters, setShowFilters] = useState(false);

  const source = searchParams.get('source');
  const destination = searchParams.get('destination');

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true);
        let response;
        
        if (source && destination) {
          response = await publicAPI.searchFlights(source, destination);
        } else {
          response = await publicAPI.getAllFlights();
        }
        
        setFlights(response.data);
      } catch (error) {
        console.error('Failed to load flights', error);
        toast.error('Failed to load flights');
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, [source, destination]);

  // Get unique airlines for filter
  const airlines = useMemo(() => {
    const uniqueAirlines = [...new Set(flights.map(flight => flight.airline))];
    return uniqueAirlines.sort();
  }, [flights]);

  // Filter and sort flights
  const filteredFlights = useMemo(() => {
    let filtered = [...flights];

    // Filter by airline
    if (selectedAirline) {
      filtered = filtered.filter(flight => flight.airline === selectedAirline);
    }

    // Filter by price range
    if (priceRange.min) {
      filtered = filtered.filter(flight => flight.basePrice >= parseInt(priceRange.min));
    }
    if (priceRange.max) {
      filtered = filtered.filter(flight => flight.basePrice <= parseInt(priceRange.max));
    }

    // Sort flights
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'airline':
        filtered.sort((a, b) => a.airline.localeCompare(b.airline));
        break;
      case 'flight-number':
        filtered.sort((a, b) => a.flightNumber.localeCompare(b.flightNumber));
        break;
      default:
        break;
    }

    return filtered;
  }, [flights, selectedAirline, priceRange, sortBy]);

  const clearFilters = () => {
    setSelectedAirline('');
    setPriceRange({ min: '', max: '' });
    setSortBy('price-asc');
  };

  const handleBookFlight = (flight) => {
    if (!user) {
      toast.error('Please login to book flights');
      navigate('/login');
      return;
    }
    
    if (user.role !== 'CUSTOMER') {
      toast.error('Only customers can book flights');
      return;
    }
    
    navigate('/book-flight', { state: { flight } });
  };

  const FlightSkeleton = () => (
    <Card className="animate-pulse">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-4">
          <div className="flex items-center space-x-4">
            <div className="skeleton h-6 w-24 rounded"></div>
            <div className="skeleton h-6 w-20 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="skeleton h-4 w-32 rounded"></div>
            <div className="skeleton h-4 w-24 rounded"></div>
          </div>
        </div>
        <div className="text-right space-y-2">
          <div className="skeleton h-4 w-20 rounded"></div>
          <div className="skeleton h-8 w-24 rounded"></div>
          <div className="skeleton h-10 w-24 rounded-xl"></div>
        </div>
      </div>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <div className="skeleton h-8 w-64 mb-4 rounded"></div>
            <div className="skeleton h-4 w-32 rounded"></div>
          </div>
          <div className="grid gap-6">
            {[1, 2, 3, 4, 5].map(i => <FlightSkeleton key={i} />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-slate-800 mb-4 font-display">
            {source && destination ? (
              <span className="flex items-center flex-wrap">
                <FaPlane className="mr-3 text-primary-500" />
                Flights from <span className="text-primary-600 mx-2">{source}</span> 
                <FaArrowRight className="mx-2 text-slate-400" />
                <span className="text-secondary-600">{destination}</span>
              </span>
            ) : (
              <span className="flex items-center">
                <FaPlane className="mr-3 text-primary-500" />
                All Available Flights
              </span>
            )}
          </h1>
          {source && destination && (
            <button
              onClick={() => navigate('/flights')}
              className="text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200 flex items-center"
            >
              ← View all flights
            </button>
          )}
        </div>

        {/* Filters Section */}
        {flights.length > 0 && (
          <Card className="mb-8 animate-slide-up">
            <div className="flex justify-between items-center mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                icon={<FaFilter />}
              >
                Filters & Sort
              </Button>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-slate-600">
                  Showing <span className="font-semibold text-primary-600">{filteredFlights.length}</span> of <span className="font-semibold">{flights.length}</span> flights
                </div>
                {(selectedAirline || priceRange.min || priceRange.max) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    icon={<FaTimes />}
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            </div>

            {showFilters && (
              <div className="border-t border-slate-200 pt-6 animate-slide-up">
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Airline Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Airline
                    </label>
                    <select
                      value={selectedAirline}
                      onChange={(e) => setSelectedAirline(e.target.value)}
                      className="input"
                    >
                      <option value="">All Airlines</option>
                      {airlines.map(airline => (
                        <option key={airline} value={airline}>{airline}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Min Price (₹)
                    </label>
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                      placeholder="0"
                      className="input"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Max Price (₹)
                    </label>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                      placeholder="50000"
                      className="input"
                    />
                  </div>

                  {/* Sort By */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="input"
                    >
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="airline">Airline</option>
                      <option value="flight-number">Flight Number</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Results */}
        {filteredFlights.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <Card variant="premium" className="max-w-md mx-auto">
              <FaPlane className="text-6xl text-slate-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {flights.length === 0 ? 'No flights found' : 'No flights match your filters'}
              </h3>
              <p className="text-slate-600 mb-6">
                {flights.length === 0 
                  ? 'Try searching for a different route or check back later.'
                  : 'Try adjusting your filters to see more results.'
                }
              </p>
              {flights.length > 0 ? (
                <Button variant="primary" onClick={clearFilters}>
                  Clear Filters
                </Button>
              ) : (
                <Button variant="primary" onClick={() => navigate('/')}>
                  Search Again
                </Button>
              )}
            </Card>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredFlights.map((flight, index) => (
              <Card 
                key={flight.flightId} 
                className={`group hover:scale-[1.02] transition-all duration-300 animate-fade-in`}
                style={{ animationDelay: `${Math.min(index * 100, 500)}ms` }}
              >
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                  <div className="flex-1 mb-6 lg:mb-0">
                    {/* Flight Header */}
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mr-3">
                          <FaPlane className="text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-primary-600 group-hover:text-primary-700 transition-colors">
                            {flight.flightNumber}
                          </h3>
                          <p className="text-sm text-slate-500">{flight.airline}</p>
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-slate-500">
                        <FaStar className="text-yellow-400 mr-1" />
                        <span>4.{Math.floor(Math.random() * 5) + 3}</span>
                      </div>
                    </div>
                    
                    {/* Flight Details */}
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="flex items-center">
                        <FaMapMarkerAlt className="text-accent-500 mr-3" />
                        <div>
                          <p className="text-sm text-slate-500 font-medium">Route</p>
                          <p className="font-bold text-slate-800">
                            {flight.sourceAirportCode} → {flight.destinationAirportCode}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <FaUsers className="text-secondary-500 mr-3" />
                        <div>
                          <p className="text-sm text-slate-500 font-medium">Available Seats</p>
                          <p className="font-bold text-slate-800">{flight.totalSeats} seats</p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <FaClock className="text-primary-500 mr-3" />
                        <div>
                          <p className="text-sm text-slate-500 font-medium">Duration</p>
                          <p className="font-bold text-slate-800">{Math.floor(Math.random() * 3) + 1}h {Math.floor(Math.random() * 60)}m</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price & Booking */}
                  <div className="text-center lg:text-right">
                    <div className="mb-6">
                      <p className="text-sm text-slate-500 font-medium mb-1">Starting from</p>
                      <p className="text-3xl font-bold text-accent-600 mb-1">
                        ₹{flight.basePrice?.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-500">per person</p>
                    </div>
                    
                    <Button
                      onClick={() => handleBookFlight(flight)}
                      variant="primary"
                      size="lg"
                      icon={<FaArrowRight />}
                      className="group-hover:scale-105 transition-transform"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>

                {/* Additional Info Bar */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center text-sm text-slate-500">
                  <div className="flex flex-wrap items-center gap-4 mb-2 sm:mb-0">
                    <span className="flex items-center">
                      <FaCalendarAlt className="mr-1" />
                      Available daily
                    </span>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                      Free cancellation
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                      Meals included
                    </span>
                  </div>
                  <span className="text-primary-600 font-medium hover:text-primary-700 cursor-pointer">
                    View details →
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Flights;