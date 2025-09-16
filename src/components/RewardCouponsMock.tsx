import React from 'react';
import { Gift, Clock, Star } from 'lucide-react';

const RewardCouponsMock = () => {
  const rewards = [
    {
      title: '20% Off Premium',
      description: 'Upgrade to premium features',
      points: 500,
      available: true,
      expires: '30 days',
      color: 'bg-gradient-to-r from-blue-500 to-purple-600'
    },
    {
      title: 'Free Wellness Book',
      description: 'Choose from curated collection',
      points: 750,
      available: true,
      expires: '15 days',
      color: 'bg-gradient-to-r from-green-500 to-teal-600'
    },
    {
      title: 'Personal Coach Session',
      description: 'One-on-one guidance',
      points: 1200,
      available: false,
      expires: '60 days',
      color: 'bg-gradient-to-r from-orange-500 to-red-600'
    }
  ];

  const currentPoints = 850;

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Rewards</h3>
        <div className="flex items-center space-x-2">
          <Star size={16} className="text-yellow-400" />
          <span className="font-bold text-yellow-400">{currentPoints} points</span>
        </div>
      </div>
      
      <div className="space-y-4">
        {rewards.map((reward, index) => (
          <div
            key={index}
            className={`${reward.color} rounded-2xl p-4 relative overflow-hidden ${
              !reward.available ? 'opacity-60' : ''
            }`}
          >
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-bold text-lg">{reward.title}</h4>
                  <p className="text-white/90 text-sm">{reward.description}</p>
                </div>
                <Gift size={24} className="text-white/80" />
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    {reward.points} points
                  </span>
                  <div className="flex items-center space-x-1 text-white/80">
                    <Clock size={12} />
                    <span className="text-xs">{reward.expires}</span>
                  </div>
                </div>
                
                <button
                  disabled={!reward.available || currentPoints < reward.points}
                  className={`px-4 py-2 rounded-xl font-medium text-sm transition-colors ${
                    reward.available && currentPoints >= reward.points
                      ? 'bg-white text-gray-800 hover:bg-gray-100'
                      : 'bg-white/20 text-white/60 cursor-not-allowed'
                  }`}
                >
                  {reward.available && currentPoints >= reward.points ? 'Redeem' : 'Locked'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RewardCouponsMock;