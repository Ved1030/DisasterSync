import React, { useState } from 'react';
import { MapPin, Camera, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TaskCard from '../components/TaskCard';
import SOSModal from '../components/SOSModal';
import { toast } from 'react-toastify';

export default function FieldDashboard() {
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: 'Medical Assessment - Downtown Clinic',
      description: 'Assess structural damage and medical equipment status at downtown clinic',
      priority: 'critical' as const,
      status: 'assigned' as const,
      location: '123 Main St, Downtown',
      assignedTo: 'Medical Team Alpha',
      estimatedTime: '2 hours'
    },
    {
      id: '2',
      title: 'Food Distribution Setup',
      description: 'Set up food distribution point at community center',
      priority: 'high' as const,
      status: 'on-way' as const,
      location: 'Community Center, Oak Ave',
      assignedTo: 'Volunteer Team B',
      estimatedTime: '3 hours'
    },
    {
      id: '3',
      title: 'Damage Survey - Residential Area',
      description: 'Conduct damage assessment in residential zone 4',
      priority: 'medium' as const,
      status: 'in-progress' as const,
      location: 'Residential Zone 4',
      assignedTo: 'Survey Team 1',
      estimatedTime: '4 hours'
    }
  ]);

  const [reportForm, setReportForm] = useState({
    type: '',
    severity: '',
    description: '',
    location: 'Current GPS Location'
  });

  const handleTaskStatusUpdate = (taskId: string, newStatus: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus as any } : task
    ));
    toast.success(`Task status updated to ${newStatus.replace('-', ' ')}`);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportForm.type || !reportForm.severity) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    toast.success('Damage report submitted successfully');
    setReportForm({
      type: '',
      severity: '',
      description: '',
      location: 'Current GPS Location'
    });
  };

  const reportTypes = [
    { value: 'structural', label: 'Structural Damage' },
    { value: 'infrastructure', label: 'Infrastructure' },
    { value: 'medical', label: 'Medical Emergency' },
    { value: 'hazard', label: 'Environmental Hazard' }
  ];

  const severityLevels = [
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Field Dashboard</h1>
            <p className="text-gray-600 mt-2">Coordinate field operations and report real-time updates</p>
          </div>
          <button
            onClick={() => setShowSOSModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
          >
            <AlertTriangle className="h-5 w-5" />
            <span>Emergency SOS</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Assigned Tasks */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Assigned Tasks</h2>
            <div className="space-y-6">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusUpdate={handleTaskStatusUpdate}
                />
              ))}
            </div>
          </div>

          {/* Damage Reporting */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Report Damage/Incident</h2>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Report Type *
                  </label>
                  <select
                    value={reportForm.type}
                    onChange={(e) => setReportForm({ ...reportForm, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select type</option>
                    {reportTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Severity *
                  </label>
                  <select
                    value={reportForm.severity}
                    onChange={(e) => setReportForm({ ...reportForm, severity: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select severity</option>
                    {severityLevels.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 border border-gray-300 rounded-md">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{reportForm.location}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={reportForm.description}
                    onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe the situation..."
                  />
                </div>

                <div className="flex space-x-2">
                  <button
                    type="button"
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
                  >
                    <Camera className="h-4 w-4" />
                    <span>Add Photo</span>
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            </div>

            {/* Quick Stats */}
            <div className="mt-8 bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Progress</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tasks Completed</span>
                  <span className="font-semibold text-green-600">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Reports Submitted</span>
                  <span className="font-semibold text-blue-600">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Hours Active</span>
                  <span className="font-semibold text-purple-600">6.5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <SOSModal isOpen={showSOSModal} onClose={() => setShowSOSModal(false)} />
    </div>
  );
}