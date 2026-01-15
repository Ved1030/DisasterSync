import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, MapPin, UserPlus, Package, BarChart3, Shield, Users, Command } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SystemStats from '../components/SystemStats';
import SOSModal from '../components/SOSModal';
import { toast } from 'react-toastify';

export default function Home() {
  const [isDisasterModeActive, setIsDisasterModeActive] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSOSModal, setShowSOSModal] = useState(false);

  const handleDisasterModeToggle = () => {
    setIsDisasterModeActive(!isDisasterModeActive);
    setShowConfirmModal(false);
    toast.success(
      isDisasterModeActive 
        ? 'Post-Disaster Mode deactivated. System in standby.' 
        : 'Post-Disaster Mode activated. All systems operational.'
    );
  };

  const quickActions = [
    {
      title: 'SOS Request',
      description: 'Emergency assistance needed',
      icon: AlertTriangle,
      action: () => setShowSOSModal(true),
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      title: 'View Live Map',
      description: 'Real-time incident tracking',
      icon: MapPin,
      href: '/map',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Register Person',
      description: 'Add affected individual',
      icon: UserPlus,
      href: '/citizen',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'Add Resources',
      description: 'Contribute supplies',
      icon: Package,
      href: '/resources',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      title: 'Command Center',
      description: 'Access coordination hub',
      icon: BarChart3,
      href: '/command',
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ];

  const dashboardCards = [
    {
      title: 'Field Dashboard',
      description: 'For volunteers, emergency teams, and field workers',
      icon: Shield,
      href: '/field',
      features: ['Task assignments', 'Damage reporting', 'GPS tracking', 'Status updates'],
      color: 'border-blue-200 hover:border-blue-400'
    },
    {
      title: 'Command Dashboard',
      description: 'For government coordinators and emergency authorities',
      icon: Command,
      href: '/command',
      features: ['Resource allocation', 'Task coordination', 'Analytics', 'Decision making'],
      color: 'border-red-200 hover:border-red-400'
    },
    {
      title: 'Citizen Dashboard',
      description: 'For affected people and the general public',
      icon: Users,
      href: '/citizen',
      features: ['Registration', 'Missing persons', 'Relief status', 'Verified alerts'],
      color: 'border-green-200 hover:border-green-400'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        {/* Emergency Banner */}
        <section className={`py-4 ${isDisasterModeActive ? 'bg-red-600' : 'bg-gray-600'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${isDisasterModeActive ? 'bg-red-300 animate-pulse' : 'bg-gray-300'}`} />
                <span className="text-white font-medium">
                  Post-Disaster Mode: {isDisasterModeActive ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
              <button
                onClick={() => setShowConfirmModal(true)}
                className="px-4 py-2 bg-white text-gray-900 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white transition-colors"
              >
                {isDisasterModeActive ? 'Deactivate' : 'Activate'} Mode
              </button>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Unified Post-Disaster
              <span className="block text-red-600">Recovery Platform</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Coordinating emergency response, resource allocation, and community recovery through intelligent task management and real-time communication.
            </p>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                const Component = action.href ? Link : 'button';
                const props = action.href ? { to: action.href } : { onClick: action.action };

                return (
                  <Component
                    key={index}
                    {...props}
                    className={`${action.color} text-white p-6 rounded-lg shadow-lg transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-opacity-50`}
                  >
                    <Icon className="h-8 w-8 mx-auto mb-3" />
                    <h3 className="font-semibold mb-1">{action.title}</h3>
                    <p className="text-sm opacity-90">{action.description}</p>
                  </Component>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dashboard Cards */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Role-Based Access</h2>
              <p className="text-lg text-gray-600">Choose your dashboard based on your role in the recovery effort</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {dashboardCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={index}
                    to={card.href}
                    className={`bg-white rounded-lg border-2 ${card.color} p-8 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                  >
                    <div className="text-center mb-6">
                      <Icon className="h-12 w-12 mx-auto mb-4 text-gray-700" />
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
                      <p className="text-gray-600">{card.description}</p>
                    </div>
                    <ul className="space-y-2">
                      {card.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* System Stats */}
        <SystemStats />
      </main>

      <Footer />

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {isDisasterModeActive ? 'Deactivate' : 'Activate'} Post-Disaster Mode
            </h3>
            <p className="text-gray-600 mb-6">
              {isDisasterModeActive 
                ? 'This will put the system in standby mode and stop active coordination.'
                : 'This will activate all emergency systems and begin active coordination.'
              }
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDisasterModeToggle}
                className={`flex-1 px-4 py-2 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${
                  isDisasterModeActive 
                    ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' 
                    : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <SOSModal isOpen={showSOSModal} onClose={() => setShowSOSModal(false)} />
    </div>
  );
}