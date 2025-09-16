import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import BottomNavigation from './components/BottomNavigation';
import Home from './pages/Home';
import Exercises from './pages/Exercises';
import HeyGen from './pages/HeyGen';
import Peer from './pages/Peer';
import Profile from './pages/Profile';
import Onboarding from './pages/Onboarding';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sage via-serenity to-sand">
      <div className="max-w-sm mx-auto bg-white/20 backdrop-blur-sm min-h-screen relative">
        <Routes>
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/home" element={<Home />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/heygen" element={<HeyGen />} />
          <Route path="/peer" element={<Peer />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        
        {/* Show navigation on all pages except onboarding */}
        <Routes>
          <Route path="/onboarding" element={null} />
          <Route path="*" element={<BottomNavigation />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;