import React from 'react';
import { TrendingUp, Target, Award } from 'lucide-react';

const ProgressStatusBar = () => {
  const goals = [
    { label: 'Weekly Meditation', current: 5, target: 7, icon: Target, color: 'text-blue-400' },
    { label: 'Daily Check-ins', current: 12, target: 15, icon: TrendingUp, color: 'text-green-400' },
    { label: 'Mindful Minutes', current: 240, target: 300, icon: Award, color: 'text-purple-400' }
  ];

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 text-white">
      <h3 className="text-lg font-bold mb-4">This Week's Progress</h3>
      
      <div className="space-y-4">
        {goals.map((goal, index) => {
          const percentage = (goal.current / goal.target) * 100;
          const Icon = goal.icon;
          
          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon size={16} className={goal.color} />
                  <span className="text-sm font-medium">{goal.label}</span>
                </div>
                <span className="text-sm text-gray-300">
                  {goal.current}/{goal.target}
                </span>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-sage rounded-full h-2 transition-all duration-300"
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressStatusBar;