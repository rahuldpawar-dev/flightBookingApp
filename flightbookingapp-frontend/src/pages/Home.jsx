import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaSearch, FaCalendarAlt, FaUsers, FaMapMarkerAlt, FaStar, FaLock, FaClock, FaGlobe } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { publicAPI } from '../services/api';
import toast from 'react-hot-toast';

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    source: '',
    destination: '',
    departureDate: '',
    passengers: 1
  });
  const [airports, setAirports] = useState([
    { airportId: 1, airportCode: 'DEL', airportName: 'Indira Gandhi International Airport', city: 'Delhi' },
    { airportId: 2, airportCode: 'BOM', airportName: 'Chhatrapati Shivaji International Airport', city: 'Mumbai' },
    { airportId: 3, airportCode: 'BLR', airportName: 'Kempegowda International Airport', city: 'Bangalore' },
    { airportId: 4, airportCode: 'MAA', airportName: 'Chennai International Airport', city: 'Chennai' },
    { airportId: 5, airportCode: 'CCU', airportName: 'Netaji Subhas Chandra Bose International Airport', city: 'Kolkata' },
    { airportId: 6, airportCode: 'HYD', airportName: 'Rajiv Gandhi International Airport', city: 'Hyderabad' },
    { airportId: 7, airportCode: 'PNQ', airportName: 'Pune Airport', city: 'Pune' },
    { airportId: 8, airportCode: 'AMD', airportName: 'Sardar Vallabhbhai Patel International Airport', city: 'Ahmedabad' },
    { airportId: 9, airportCode: 'GOI', airportName: 'Goa International Airport', city: 'Goa' },
    { airportId: 10, airportCode: 'JAI', airportName: 'Jaipur International Airport', city: 'Jaipur' }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAirports();
  }, []);

  const loadAirports = async () => {
    try {
      const response = await publicAPI.getAllAirports();
      setAirports(response.data);
    } catch (error) {
      console.error('Failed to load airports', error);
      // Keep mock data if API fails
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchData.source || !searchData.destination) {
      toast.error('Please select both departure and destination airports');
      return;
    }
    if (searchData.source === searchData.destination) {
      toast.error('Departure and destination cannot be the same');
      return;
    }
    
    const params = new URLSearchParams({
      source: searchData.source,
      destination: searchData.destination,
      ...(searchData.departureDate && { date: searchData.departureDate }),
      ...(searchData.passengers && { passengers: searchData.passengers })
    });
    
    navigate(`/flights?${params.toString()}`);
  };

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  const features = [
    {
      icon: FaLock,
      title: 'Secure Booking',
      description: 'Your data is protected with bank-level security'
    },
    {
      icon: FaClock,
      title: '24/7 Support',
      description: 'Round-the-clock customer service for your peace of mind'
    },
    {
      icon: FaGlobe,
      title: 'Global Coverage',
      description: 'Access to flights worldwide with trusted airlines'
    },
    {
      icon: FaStar,
      title: 'Best Prices',
      description: 'Guaranteed lowest prices with our price match promise'
    }
  ];

  const stats = [
    { number: '10M+', label: 'Happy Travelers' },
    { number: '500+', label: 'Airlines' },
    { number: '1000+', label: 'Destinations' },
    { number: '99.9%', label: 'Uptime' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50"></div>
        <div className="absolute inset-0 bg-mesh"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-r from-secondary-400 to-accent-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-16 h-16 bg-gradient-to-r from-accent-400 to-primary-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>

        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display">
              <span className="gradient-text">Discover</span>
              <br />
              <span className="text-slate-800">Your Next Adventure</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Book flights to anywhere in the world with confidence. 
              Experience premium service, unbeatable prices, and seamless travel.
            </p>
          </div>

          {/* Search Form */}
          <Card variant="premium" className="max-w-4xl mx-auto animate-slide-up">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <FaMapMarkerAlt className="inline mr-2" />
                    From
                  </label>
                  <select
                    value={searchData.source}
                    onChange={(e) => handleInputChange('source', e.target.value)}
                    className="input"
                    required
                  >
                    <option value="">Select departure</option>
                    <option value="DEL">DEL - Delhi</option>
                    <option value="BOM">BOM - Mumbai</option>
                    <option value="BLR">BLR - Bangalore</option>
                    <option value="MAA">MAA - Chennai</option>
                    <option value="CCU">CCU - Kolkata</option>
                    <option value="HYD">HYD - Hyderabad</option>
                    <option value="PNQ">PNQ - Pune</option>
                    <option value="AMD">AMD - Ahmedabad</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <FaMapMarkerAlt className="inline mr-2" />
                    To
                  </label>
                  <select
                    value={searchData.destination}
                    onChange={(e) => handleInputChange('destination', e.target.value)}
                    className="input"
                    required
                  >
                    <option value="">Select destination</option>
                    <option value="DEL">DEL - Delhi</option>
                    <option value="BOM">BOM - Mumbai</option>
                    <option value="BLR">BLR - Bangalore</option>
                    <option value="MAA">MAA - Chennai</option>
                    <option value="CCU">CCU - Kolkata</option>
                    <option value="HYD">HYD - Hyderabad</option>
                    <option value="PNQ">PNQ - Pune</option>
                    <option value="AMD">AMD - Ahmedabad</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <FaCalendarAlt className="inline mr-2" />
                    Departure
                  </label>
                  <input
                    type="date"
                    value={searchData.departureDate}
                    onChange={(e) => handleInputChange('departureDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <FaUsers className="inline mr-2" />
                    Passengers
                  </label>
                  <select
                    value={searchData.passengers}
                    onChange={(e) => handleInputChange('passengers', parseInt(e.target.value))}
                    className="input"
                  >
                    {[1,2,3,4,5,6,7,8,9].map(num => (
                      <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={loading}
                  icon={<FaSearch />}
                  className="px-12 py-4 text-lg"
                >
                  Search Flights
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl md:text-5xl font-bold mb-2 font-display">
                  {stat.number}
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-primary-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              Why Choose <span className="gradient-text">SkyBooker</span>?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Experience the difference with our premium flight booking service
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-800">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
            Ready to Take Off?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join millions of travelers who trust SkyBooker for their flight booking needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/flights')}
              className="px-8 py-4"
            >
              Browse Flights
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/register')}
              className="px-8 py-4 border-white text-white hover:bg-white hover:text-slate-900"
            >
              Sign Up Free
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;