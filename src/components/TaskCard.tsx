import React from 'react';
import { MapPin, Clock, User, CheckCircle } from 'lucide-react';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    description: string;
    priority: 'critical' | 'high' | 'medium' | 'low';
    status: 'assigned' | 'on-way' | 'in-progress' | 'completed';
    location: string;
    assignedTo?: string;
    estimatedTime?: string;
  };
  onStatusUpdate?: (taskId: string, newStatus: string) => void;
  showActions?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onStatusUpdate, showActions = true }) => {
  const priorityColors = {
    critical: 'bg-red-100 text-red-800 border-red-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-green-100 text-green-800 border-green-200'
  };

  const statusColors = {
    assigned: 'bg-gray-100 text-gray-800',
    'on-way': 'bg-blue-100 text-blue-800',
    'in-progress': 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800'
  };

  const nextStatus = {
    assigned: 'on-way',
    'on-way': 'in-progress',
    'in-progress': 'completed',
    completed: 'completed'
  };

  const nextStatusLabel = {
    assigned: 'Mark On the Way',
    'on-way': 'Start Task',
    'in-progress': 'Complete Task',
    completed: 'Completed'
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
        <div className="flex space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityColors[task.priority]}`}>
            {task.priority.toUpperCase()}
          </span>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[task.status]}`}>
            {task.status.replace('-', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      <p className="text-gray-600 mb-4">{task.description}</p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-2" />
          {task.location}
        </div>
        {task.assignedTo && (
          <div className="flex items-center text-sm text-gray-500">
            <User className="h-4 w-4 mr-2" />
            Assigned to: {task.assignedTo}
          </div>
        )}
        {task.estimatedTime && (
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-2" />
            Est. time: {task.estimatedTime}
          </div>
        )}
      </div>

      {showActions && task.status !== 'completed' && onStatusUpdate && (
        <button
          onClick={() => onStatusUpdate(task.id, nextStatus[task.status])}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          {nextStatusLabel[task.status]}
        </button>
      )}

      {task.status === 'completed' && (
        <div className="flex items-center justify-center py-2 text-green-600">
          <CheckCircle className="h-5 w-5 mr-2" />
          <span className="font-medium">Task Completed</span>
        </div>
      )}
    </div>
  );
};

export default TaskCard;