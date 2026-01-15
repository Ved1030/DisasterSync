import React, { useState } from 'react';
import { MapPin, AlertTriangle, Package, Home, Users, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SOSModal from '../components/SOSModal';

export default function LiveMap() {
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [activeFilters, setActiveFilters] = useState({
    damaged: true,
    blocked: true,
    sos: true,
    resources: true,
    shelters: true
  });

  const incidents = [
    {
      id: '1',
      type: 'sos',
      title: 'Medical Emergency',
      description: 'Elderly person needs immediate medical attention',
      location: 'Downtown Clinic Area',
      coordinates: { x: 45, y: 30 },
      severity: 'critical',
      status: 'active',
      assignedTeam: 'Medical Team Alpha',
      timeline: [
        { time: '10:30 AM', event: 'SOS alert received' },
        { time: '10:32 AM', event: 'Medical team dispatched' },
        { time: '10:45 AM', event: 'Team en route' }
      ]
    },
    {
      id: '2',
      type: 'damaged',
      title: 'Structural Damage',
      description: 'Building collapse blocking main road',
      location: 'Main Street & 5th Ave',
      coordinates: { x: 60, y: 45 },
      severity: 'high',
      status: 'in-progress',
      assignedTeam: 'Engineering Team B',
      timeline: [
        { time: '9:15 AM', event: 'Damage reported' },
        { time: '9:30 AM', event: 'Assessment team assigned' },
        { time: '10:00 AM', event: 'Clearing operations started' }
      ]
    },
    {
      id: '3',
      type: 'shelter',
      title: 'Community Center Shelter',
      description: 'Active shelter with 156/200 capacity',
      location: 'North Community Center',
      coordinates: { x: 25, y: 60 },
      severity: 'medium',
      status: 'operational',
      capacity: '156/200',
      facilities: ['Medical', 'Kitchen', 'Childcare']
    },
    {
      id: '4',
      type: 'resources',
      title: 'Supply Distribution Point',
      description: 'Food and water distribution active',
      location: 'Central Park',
      coordinates: { x: 70, y: 25 },
      severity: 'low',
      status: 'operational',
      supplies: ['Food', 'Water', 'Medical supplies']
    }
  ];

  const getMarkerColor = (type: string, severity?: string) => {
    switch (type) {
      case 'sos':
        return severity === 'critical' ? 'bg-red-600' : 'bg-red-500';
      case 'damaged':
        return 'bg-orange-500';
      case 'blocked':
        return 'bg-yellow-500';
      case 'resources':
        return 'bg-green-500';
      case 'shelter':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'sos':
        return AlertTriangle;
      case 'damaged':
      case 'blocked':
        return MapPin;
      case 'resources':
        return Package;
      case 'shelter':
        return Home;
      default:
        return MapPin;
    }
  };

  const filteredIncidents = incidents.filter(incident => activeFilters[incident.type as keyof typeof activeFilters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Live Incident Map</h1>
            <p className="text-gray-600 mt-2">Real-time tracking of incidents, resources, and response teams</p>
          </div>
          <button
            onClick={() => setShowSOSModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
          >
            <AlertTriangle className="h-5 w-5" />
            <span>Emergency SOS</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Map Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              {/* Layer Controls */}
              <div className="flex items-center space-x-4 mb-6 pb-4 border-b border-gray-200">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Layers:</span>
                {Object.entries(activeFilters).map(([key, active]) => (
                  <label key={key} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={(e) => setActiveFilters({ ...activeFilters, [key]: e.target.checked })}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
                    />
                    <span className="text-sm text-gray-600 capitalize">{key}</span>
                  </label>
                ))}
              </div>

              {/* Map Container */}
              <div className="relative bg-gray-100 rounded-lg h-96 overflow-hidden">
                {/* Simulated Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100">
                  {/* Grid lines to simulate map */}
                  <div className="absolute inset-0 opacity-20">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={`h-${i}`} className="absolute w-full h-px bg-gray-400" style={{ top: `${i * 10}%` }} />
                    ))}
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div key={`v-${i}`} className="absolute h-full w-px bg-gray-400" style={{ left: `${i * 10}%` }} />
                    ))}
                  </div>

                  {/* Map Markers */}
                  {filteredIncidents.map((incident) => {
                    const Icon = getMarkerIcon(incident.type);
                    return (
                      <button
                        key={incident.id}
                        onClick={() => setSelectedIncident(incident)}
                        className={`absolute w-8 h-8 ${getMarkerColor(incident.type, incident.severity)} rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                        style={{
                          left: `${incident.coordinates.x}%`,
                          top: `${incident.coordinates.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                        aria-label={`${incident.type} incident at ${incident.location}`}
                      >
                        <Icon className="h-4 w-4" />
                      </button>
                    );
                  })}
                </div>

                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Legend</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-2" />
                      <span>SOS Alerts</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mr-2" />
                      <span>Damage</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                      <span>Resources</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
                      <span>Shelters</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Incident Details Panel */}
          <div className="lg:col-span-1">
            {selectedIncident ? (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{selectedIncident.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    selectedIncident.severity === 'critical' ? 'bg-red-100 text-red-800' :
                    selectedIncident.severity === 'high' ? 'bg-orange-100 text-orange-800' :
                    selectedIncident.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {selectedIncident.severity?.toUpperCase() || 'ACTIVE'}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Description</h4>
                    <p className="text-sm text-gray-600">{selectedIncident.description}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Location</h4>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      {selectedIncident.location}
                    </div>
                  </div>

                  {selectedIncident.assignedTeam && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Assigned Team</h4>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-1" />
                        {selectedIncident.assignedTeam}
                      </div>
                    </div>
                  )}

                  {selectedIncident.capacity && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Capacity</h4>
                      <p className="text-sm text-gray-600">{selectedIncident.capacity}</p>
                    </div>
                  )}

                  {selectedIncident.facilities && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Facilities</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedIncident.facilities.map((facility: string, index: number) => (
                          <span key={index} className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedIncident.supplies && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-1">Available Supplies</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedIncident.supplies.map((supply: string, index: number) => (
                          <span key={index} className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                            {supply}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedIncident.timeline && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Timeline</h4>
                      <div className="space-y-2">
                        {selectedIncident.timeline.map((event: any, index: number) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5" />
                            <div>
                              <p className="text-xs font-medium text-gray-900">{event.time}</p>
                              <p className="text-xs text-gray-600">{event.event}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select an Incident</h3>
                <p className="text-gray-600">Click on any marker on the map to view detailed information about incidents, resources, and response status.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <SOSModal isOpen={showSOSModal} onClose={() => setShowSOSModal(false)} />
    </div>
  );
}