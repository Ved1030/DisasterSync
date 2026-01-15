import React, { useState } from 'react';
import { Package, Plus, AlertTriangle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SOSModal from '../components/SOSModal';
import { toast } from 'react-toastify';

export default function Resources() {
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [resourceForm, setResourceForm] = useState({
    type: '',
    quantity: '',
    location: '',
    description: '',
    donor: ''
  });

  const [resources, setResources] = useState([
    {
      id: '1',
      type: 'Medical Supplies',
      quantity: 150,
      location: 'Central Warehouse',
      status: 'available',
      donor: 'Red Cross',
      description: 'First aid kits, bandages, medications'
    },
    {
      id: '2',
      type: 'Food & Water',
      quantity: 2500,
      location: 'Distribution Center A',
      status: 'available',
      donor: 'Local Food Bank',
      description: 'MREs, bottled water, canned goods'
    },
    {
      id: '3',
      type: 'Emergency Vehicles',
      quantity: 12,
      location: 'Motor Pool',
      status: 'assigned',
      donor: 'City Government',
      description: 'Ambulances, fire trucks, rescue vehicles'
    },
    {
      id: '4',
      type: 'Shelter Materials',
      quantity: 75,
      location: 'Storage Facility B',
      status: 'available',
      donor: 'Construction Company',
      description: 'Tents, blankets, sleeping bags'
    },
    {
      id: '5',
      type: 'Communication Equipment',
      quantity: 30,
      location: 'Tech Center',
      status: 'available',
      donor: 'Tech Volunteers',
      description: 'Radios, satellite phones, charging stations'
    }
  ]);

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resourceForm.type || !resourceForm.quantity || !resourceForm.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newResource = {
      id: Date.now().toString(),
      type: resourceForm.type,
      quantity: parseInt(resourceForm.quantity),
      location: resourceForm.location,
      status: 'available',
      donor: resourceForm.donor || 'Anonymous',
      description: resourceForm.description
    };

    setResources([...resources, newResource]);
    toast.success('Resource added successfully');
    
    setResourceForm({
      type: '',
      quantity: '',
      location: '',
      description: '',
      donor: ''
    });
    setShowAddForm(false);
  };

  const resourceTypes = [
    'Medical Supplies',
    'Food & Water',
    'Shelter Materials',
    'Clothing',
    'Emergency Vehicles',
    'Communication Equipment',
    'Tools & Equipment',
    'Other'
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'assigned':
        return 'bg-yellow-100 text-yellow-800';
      case 'used':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Resource Management</h1>
            <p className="text-gray-600 mt-2">Coordinate and track available resources for disaster response</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              <Plus className="h-5 w-5" />
              <span>Add Resource</span>
            </button>
            <button
              onClick={() => setShowSOSModal(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
            >
              <AlertTriangle className="h-5 w-5" />
              <span>Emergency SOS</span>
            </button>
          </div>
        </div>

        {/* Add Resource Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Add New Resource</h2>
            <form onSubmit={handleAddResource} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Resource Type *
                  </label>
                  <select
                    value={resourceForm.type}
                    onChange={(e) => setResourceForm({ ...resourceForm, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select type</option>
                    {resourceTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    value={resourceForm.quantity}
                    onChange={(e) => setResourceForm({ ...resourceForm, quantity: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                    min="1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={resourceForm.location}
                    onChange={(e) => setResourceForm({ ...resourceForm, location: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Where is this resource located?"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donor/Organization
                  </label>
                  <input
                    type="text"
                    value={resourceForm.donor}
                    onChange={(e) => setResourceForm({ ...resourceForm, donor: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Who is providing this resource?"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={resourceForm.description}
                  onChange={(e) => setResourceForm({ ...resourceForm, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Additional details about this resource..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  Add Resource
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div key={resource.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Package className="h-6 w-6 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">{resource.type}</h3>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(resource.status)}`}>
                  {resource.status.toUpperCase()}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Quantity:</span>
                  <span className="font-medium">{resource.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Location:</span>
                  <span className="font-medium text-sm">{resource.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Donor:</span>
                  <span className="font-medium text-sm">{resource.donor}</span>
                </div>
              </div>

              {resource.description && (
                <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
              )}

              <div className="flex space-x-2">
                {resource.status === 'available' && (
                  <button className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                    Assign
                  </button>
                )}
                <button className="flex-1 px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-12 bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Resource Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {resources.filter(r => r.status === 'available').length}
              </div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {resources.filter(r => r.status === 'assigned').length}
              </div>
              <div className="text-sm text-gray-600">Assigned</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">
                {resources.filter(r => r.status === 'used').length}
              </div>
              <div className="text-sm text-gray-600">Used</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {resources.reduce((sum, r) => sum + r.quantity, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Items</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <SOSModal isOpen={showSOSModal} onClose={() => setShowSOSModal(false)} />
    </div>
  );
}