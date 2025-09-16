import React from 'react';
import MessengerMock from '../components/MessengerMock';
import FilterBar from '../components/FilterBar';

const Peer = () => {
  return (
    <div className="pb-20 pt-6">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Connect</h1>
        <p className="text-gray-600">Share and connect with others on their wellness journey</p>
      </div>

      <div className="px-6 space-y-4">
        <FilterBar />
        <MessengerMock />
      </div>
    </div>
  );
};

export default Peer;