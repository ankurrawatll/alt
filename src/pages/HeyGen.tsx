import React from 'react';
import HeyGenMock from '../components/HeyGenMock';
import DailyReflectionForm from '../components/DailyReflectionForm';

const HeyGen = () => {
  return (
    <div className="pb-20 pt-6">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Daily Reflection</h1>
        <p className="text-gray-600">Connect with your inner self</p>
      </div>

      <div className="px-6 space-y-6">
        <HeyGenMock />
        <DailyReflectionForm />
      </div>
    </div>
  );
};

export default HeyGen;