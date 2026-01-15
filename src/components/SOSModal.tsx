import React, { useState } from 'react';
import { X, MapPin, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SOSModal: React.FC<SOSModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    emergencyType: '',
    severity: '',
    description: '',
    location: 'Auto-detected: 40.7128° N, 74.0060° W'
  });

  const emergencyTypes = [
    { value: 'medical', label: 'Medical Emergency' },
    { value: 'food', label: 'Food & Water' },
    { value: 'shelter', label: 'Shelter Needed' },
    { value: 'rescue', label: 'Rescue Required' }
  ];

  const severityLevels = [
    { value: 'critical', label: 'Critical - Life Threatening' },
    { value: 'high', label: 'High - Urgent' },
    { value: 'medium', label: 'Medium - Important' },
    { value: 'low', label: 'Low - Non-urgent' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.emergencyType || !formData.severity) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate SOS submission
    toast.success('SOS alert sent successfully! Emergency teams have been notified.');
    
    // Reset form
    setFormData({
      emergencyType: '',
      severity: '',
      description: '',
      location: 'Auto-detected: 40.7128° N, 74.0060° W'
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900">Emergency SOS Request</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label="Close SOS modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Emergency Type *
            </label>
            <select
              value={formData.emergencyType}
              onChange={(e) => setFormData({ ...formData, emergencyType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              required
            >
              <option value="">Select emergency type</option>
              {emergencyTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Severity Level *
            </label>
            <select
              value={formData.severity}
              onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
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
              <span className="text-sm text-gray-700">{formData.location}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Details
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              placeholder="Describe the situation..."
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
            >
              Send SOS Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SOSModal;