import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './src/pages/Home';
import FieldDashboard from './src/pages/FieldDashboard';
import CommandDashboard from './src/pages/CommandDashboard';
import CitizenDashboard from './src/pages/CitizenDashboard';
import LiveMap from './src/pages/LiveMap';
import Resources from './src/pages/Resources';
import NotFound from './src/pages/NotFound';

const App: React.FC = () => {
  return (
    <Theme appearance="inherit" radius="large" scaling="100%">
      <Router>
        <main className="min-h-screen font-sans">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/field" element={<FieldDashboard />} />
            <Route path="/command" element={<CommandDashboard />} />
            <Route path="/citizen" element={<CitizenDashboard />} />
            <Route path="/map" element={<LiveMap />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            newestOnTop
            closeOnClick
            pauseOnHover
          />
        </main>
      </Router>
    </Theme>
  );
}

export default App;