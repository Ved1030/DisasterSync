import React, { useState } from 'react';
import { Search, UserPlus, AlertTriangle, MapPin, Bell } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SOSModal from '../components/SOSModal';
import { toast } from 'react-toastify';

export default function CitizenDashboard() {
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('register');
  
  const [registrationForm, setRegistrationForm] = useState({
    name: '',
    id: '',
    phone: '',
    address: '',
    status: '',
    needs: []
  });

  const [searchQuery, setSearchQuery] = useState('');

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registrationForm.name || !registrationForm.phone) {
      toast.error('Please fill in required fields');
      return;
    }
    
    toast.success('Registration submitted successfully. You will be contacted by relief teams.');
    setRegistrationForm({
      name: '',
      id: '',
      phone: '',
      address: '',
      status: '',
      needs: []
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      toast.error('Please enter a name or ID to search');
      return;
    }
    
    toast.info('Search completed. No matching records found in current database.');
  };

  const statusOptions = [
    { value: 'safe', label: 'Safe - No immediate needs' },
    { value: 'displaced', label: 'Displaced - Need shelter' },
    { value: 'injured', label: 'Injured - Need medical attention' },
    { value: 'missing', label: 'Missing family members' }
  ];

  const needsOptions = [
    'Food & Water',
    'Medical Care',
    'Shelter',
    'Transportation',
    'Clothing',
    'Communication'
  ];

  const verifiedAlerts = [
    {
      id: '1',
      title: 'Food Distribution - Community Center',
      message: 'Free meals available daily 12-6 PM at North Community Center',
      time: '2 hours ago',
      type: 'food'
    },
    {
      id: '2',
      title: 'Medical Camp - High School',
      message: 'Free medical checkups and basic treatment at Central High School',
      time: '4 hours ago',
      type: 'medical'
    },
    {
      id: '3',
      title: 'Shelter Update',
      message: 'Convention Center has 77 beds available. Transportation provided.',
      time: '6 hours ago',
      type: 'shelter'
    }
  ];

  const tabs = [
    { id: 'register', label: 'Register', icon: UserPlus },
    { id: 'search', label: 'Find Missing', icon: Search },
    { id: 'alerts', label: 'Relief Updates', icon: Bell }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Citizen Dashboard</h1>
            <p className="text-gray-600 mt-2">Register for assistance and stay informed</p>
          </div>
          <button
            onClick={() => setShowSOSModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
          >
            <AlertTriangle className="h-5 w-5" />
            <span>Emergency SOS</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    selectedTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {selectedTab === 'register' && (
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Register as Affected Person</h2>
            <form onSubmit={handleRegistrationSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={registrationForm.name}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ID Number
                  </label>
                  <input
                    type="text"
                    value={registrationForm.id}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, id: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={registrationForm.phone}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Status
                  </label>
                  <select
                    value={registrationForm.status}
                    onChange={(e) => setRegistrationForm({ ...registrationForm, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select status</option>
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Address/Location
                </label>
                <textarea
                  value={registrationForm.address}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, address: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Where can relief teams find you?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Immediate Needs (select all that apply)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {needsOptions.map((need) => (
                    <label key={need} className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{need}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                Submit Registration
              </button>
            </form>
          </div>
        )}

        {selectedTab === 'search' && (
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Search Missing Persons</h2>
            <form onSubmit={handleSearch} className="mb-8">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter name or ID number..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Search Database</h3>
              <p className="text-gray-600">
                Enter the name or ID of a missing person to search our registry of registered individuals and shelter occupants.
              </p>
            </div>
          </div>
        )}

        {selectedTab === 'alerts' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Verified Relief Updates</h2>
            {verifiedAlerts.map((alert) => (
              <div key={alert.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{alert.title}</h3>
                  <span className="text-sm text-gray-500">{alert.time}</span>
                </div>
                <p className="text-gray-600 mb-4">{alert.message}</p>
                <div className="flex items-center text-sm text-blue-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>View on map</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
      <SOSModal isOpen={showSOSModal} onClose={() => setShowSOSModal(false)} />
    </div>
  );
}