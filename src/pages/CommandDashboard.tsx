import React, { useState } from 'react';
import { BarChart3, Users, Package, MapPin, AlertTriangle, CheckSquare } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SOSModal from '../components/SOSModal';
import { toast } from 'react-toastify';

export default function CommandDashboard() {
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');

  const [suggestedAssignments, setSuggestedAssignments] = useState([
    {
      id: '1',
      problem: 'Medical emergency at downtown clinic',
      suggestedResource: 'Medical Team Alpha + Ambulance Unit 3',
      suggestedTeam: 'Emergency Medical Response',
      priority: 'critical',
      location: '123 Main St'
    },
    {
      id: '2',
      problem: 'Food shortage in residential zone 4',
      suggestedResource: '500 MREs + Water supplies',
      suggestedTeam: 'Volunteer Distribution Team B',
      priority: 'high',
      location: 'Residential Zone 4'
    }
  ]);

  const [resources, setResources] = useState([
    { id: '1', type: 'Medical Supplies', quantity: 150, location: 'Central Warehouse', status: 'available' },
    { id: '2', type: 'Food & Water', quantity: 2500, location: 'Distribution Center A', status: 'available' },
    { id: '3', type: 'Emergency Vehicles', quantity: 12, location: 'Motor Pool', status: 'assigned' },
    { id: '4', type: 'Shelter Materials', quantity: 75, location: 'Storage Facility B', status: 'available' }
  ]);

  const [shelters, setShelters] = useState([
    { id: '1', name: 'Community Center North', capacity: 200, occupied: 156, facilities: ['Medical', 'Kitchen', 'Childcare'] },
    { id: '2', name: 'High School Gymnasium', capacity: 150, occupied: 89, facilities: ['Kitchen', 'Showers'] },
    { id: '3', name: 'Convention Center', capacity: 500, occupied: 423, facilities: ['Medical', 'Kitchen', 'Childcare', 'Pet Area'] }
  ]);

  const handleApproveAssignment = (assignmentId: string) => {
    setSuggestedAssignments(prev => prev.filter(a => a.id !== assignmentId));
    toast.success('Assignment approved and task created');
  };

  const handleModifyAssignment = (assignmentId: string) => {
    toast.info('Assignment modification interface would open here');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'assignments', label: 'Task Assignment', icon: CheckSquare },
    { id: 'resources', label: 'Resources', icon: Package },
    { id: 'shelters', label: 'Shelters', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Command Dashboard</h1>
            <p className="text-gray-600 mt-2">Central coordination and resource management</p>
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
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Incidents</p>
                  <p className="text-2xl font-bold text-red-600">23</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Teams Deployed</p>
                  <p className="text-2xl font-bold text-blue-600">18</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Resources Used</p>
                  <p className="text-2xl font-bold text-green-600">67%</p>
                </div>
                <Package className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
                  <p className="text-2xl font-bold text-purple-600">12m</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'assignments' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">AI-Suggested Task Assignments</h2>
            {suggestedAssignments.map((assignment) => (
              <div key={assignment.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{assignment.problem}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {assignment.location}
                      </div>
                      <div>
                        <strong>Suggested Resource:</strong> {assignment.suggestedResource}
                      </div>
                      <div>
                        <strong>Suggested Team:</strong> {assignment.suggestedTeam}
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    assignment.priority === 'critical' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {assignment.priority.toUpperCase()}
                  </span>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleApproveAssignment(assignment.id)}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                  >
                    ✅ Approve Assignment
                  </button>
                  <button
                    onClick={() => handleModifyAssignment(assignment.id)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
                  >
                    ❌ Modify Assignment
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedTab === 'resources' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Resource Pool Management</h2>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                Add Resource
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.map((resource) => (
                <div key={resource.id} className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{resource.type}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      resource.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {resource.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div>Quantity: <span className="font-medium">{resource.quantity}</span></div>
                    <div>Location: <span className="font-medium">{resource.location}</span></div>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <button className="flex-1 px-3 py-2 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                      Assign
                    </button>
                    <button className="flex-1 px-3 py-2 text-xs border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
                      Update
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedTab === 'shelters' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Shelter & Rehabilitation Management</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {shelters.map((shelter) => (
                <div key={shelter.id} className="bg-white rounded-lg border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{shelter.name}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Occupancy</span>
                      <span className="font-medium">
                        {shelter.occupied}/{shelter.capacity}
                        <span className={`ml-2 text-xs ${
                          shelter.occupied / shelter.capacity > 0.9 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          ({Math.round((shelter.occupied / shelter.capacity) * 100)}%)
                        </span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          shelter.occupied / shelter.capacity > 0.9 ? 'bg-red-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${(shelter.occupied / shelter.capacity) * 100}%` }}
                      />
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Facilities:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {shelter.facilities.map((facility, index) => (
                          <span key={index} className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                    Manage Assignments
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
      <SOSModal isOpen={showSOSModal} onClose={() => setShowSOSModal(false)} />
    </div>
  );
}