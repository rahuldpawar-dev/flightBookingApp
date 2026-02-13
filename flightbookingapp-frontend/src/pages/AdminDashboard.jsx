import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminAPI, publicAPI } from '../services/api';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';

// Simple Card component
const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-soft border border-neutral-200 ${className}`}>
    {children}
  </div>
);

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('airports');
  const [airports, setAirports] = useState([]);
  const [flights, setFlights] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState('');
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [editingAirport, setEditingAirport] = useState(null);
  const [editingFlight, setEditingFlight] = useState(null);

  const airportForm = useForm();
  const flightForm = useForm();
  const scheduleForm = useForm();

  useEffect(() => {
    loadAirports();
    loadFlights();
  }, []);

  useEffect(() => {
    const fetchSchedules = async () => {
      if (!selectedFlight) {
        setSchedules([]);
        return;
      }
      try {
        const response = await adminAPI.getSchedulesByFlight(selectedFlight);
        setSchedules(response.data);
      } catch (error) {
        console.error('Failed to load schedules', error);
        toast.error('Failed to load schedules');
      }
    };

    fetchSchedules();
  }, [selectedFlight]);

  const loadAirports = async () => {
    try {
      const response = await publicAPI.getAllAirports();
      setAirports(response.data);
    } catch (error) {
      console.error('Airport loading error:', error);
      toast.error('Failed to load airports');
    }
  };

  const loadFlights = async () => {
    try {
      const response = await publicAPI.getAllFlights();
      setFlights(response.data);
    } catch (error) {
      console.error('Flight loading error:', error);
      toast.error('Failed to load flights');
    }
  };

  const handleAddAirport = async (data) => {
    try {
      if (editingAirport) {
        await adminAPI.updateAirport(editingAirport.airportId, data);
        toast.success('Airport updated successfully!');
        setEditingAirport(null);
      } else {
        await adminAPI.addAirport(data);
        toast.success('Airport added successfully!');
      }
      airportForm.reset();
      loadAirports();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save airport');
    }
  };

  const handleEditAirport = (airport) => {
    setEditingAirport(airport);
    airportForm.reset({
      code: airport.code,
      name: airport.name,
      city: airport.city,
      country: airport.country
    });
  };

  const handleDeleteAirport = async (id) => {
    if (!window.confirm('Are you sure you want to delete this airport?')) return;
    
    try {
      await adminAPI.deleteAirport(id);
      toast.success('Airport deleted successfully!');
      loadAirports();
    } catch (error) {
      toast.error('Failed to delete airport');
    }
  };

  const tabs = [
    { id: 'airports', label: 'Airports', icon: '🏢' },
    { id: 'flights', label: 'Flights', icon: '✈️' },
    { id: 'schedules', label: 'Schedules', icon: '📅' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-neutral-800 font-display">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              variant={activeTab === tab.id ? 'primary' : 'ghost'}
              className="px-6 py-3"
            >
              {tab.icon} {tab.label}
            </Button>
          ))}
        </div>

        {/* Airports Tab */}
        {activeTab === 'airports' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Add Airport Form */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">
                  {editingAirport ? 'Edit Airport' : 'Add New Airport'}
                </h2>
                {editingAirport && (
                  <Button 
                    onClick={() => {
                      setEditingAirport(null);
                      airportForm.reset();
                    }} 
                    variant="ghost"
                  >
                    Cancel
                  </Button>
                )}
              </div>
              <form onSubmit={airportForm.handleSubmit(handleAddAirport)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Airport Code</label>
                  <input
                    type="text"
                    {...airportForm.register('code', { 
                      required: 'Code is required',
                      pattern: { value: /^[A-Z]{3}$/, message: 'Code must be 3 uppercase letters' }
                    })}
                    className="input"
                    placeholder="e.g., BOM"
                  />
                  {airportForm.formState.errors.code && (
                    <p className="text-red-500 text-sm mt-1">{airportForm.formState.errors.code.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Airport Name</label>
                  <input
                    type="text"
                    {...airportForm.register('name', { required: 'Name is required' })}
                    className="input"
                    placeholder="e.g., Chhatrapati Shivaji International"
                  />
                  {airportForm.formState.errors.name && (
                    <p className="text-red-500 text-sm mt-1">{airportForm.formState.errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">City</label>
                  <input
                    type="text"
                    {...airportForm.register('city', { required: 'City is required' })}
                    className="input"
                    placeholder="e.g., Mumbai"
                  />
                  {airportForm.formState.errors.city && (
                    <p className="text-red-500 text-sm mt-1">{airportForm.formState.errors.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Country</label>
                  <input
                    type="text"
                    {...airportForm.register('country', { required: 'Country is required' })}
                    className="input"
                    placeholder="e.g., India"
                  />
                  {airportForm.formState.errors.country && (
                    <p className="text-red-500 text-sm mt-1">{airportForm.formState.errors.country.message}</p>
                  )}
                </div>

                <Button type="submit" variant="primary" fullWidth>
                  {editingAirport ? 'Update Airport' : 'Add Airport'}
                </Button>
              </form>
            </Card>

            {/* Airports List */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Existing Airports</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin">
                {airports.map((airport) => (
                  <div key={airport.airportId} className="flex justify-between items-center p-3 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors">
                    <div>
                      <p className="font-medium">{airport.code} - {airport.name}</p>
                      <p className="text-sm text-neutral-600">{airport.city}, {airport.country}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleEditAirport(airport)} 
                        variant="ghost" 
                        size="sm"
                        className="text-primary-600"
                      >
                        Edit
                      </Button>
                      <Button 
                        onClick={() => handleDeleteAirport(airport.airportId)} 
                        variant="ghost" 
                        size="sm"
                        className="text-red-600"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
                {airports.length === 0 && (
                  <p className="text-neutral-500 text-center py-8">No airports found</p>
                )}
              </div>
            </Card>
          </div>
        )}

        {/* Flights Tab */}
        {activeTab === 'flights' && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-neutral-600 mb-4">Flights Management</h2>
            <p className="text-neutral-500">Flight management functionality coming soon...</p>
          </div>
        )}

        {/* Schedules Tab */}
        {activeTab === 'schedules' && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-neutral-600 mb-4">Schedules Management</h2>
            <p className="text-neutral-500">Schedule management functionality coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;