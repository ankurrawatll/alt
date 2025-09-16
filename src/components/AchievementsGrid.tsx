import React from 'react';
import { Trophy, Star, Zap, Heart, Target, Calendar } from 'lucide-react';

const AchievementsGrid = () => {
  const achievements = [
    { 
      icon: Trophy, 
      title: 'First Week', 
      description: 'Completed 7 days', 
      earned: true,
      color: 'text-yellow-400'
    },
    { 
      icon: Star, 
      title: 'Meditation Master', 
      description: '50 sessions completed', 
      earned: true,
      color: 'text-blue-400'
    },
    { 
      icon: Zap, 
      title: 'Streak Champion', 
      description: '30-day streak', 
      earned: false,
      color: 'text-orange-400'
    },
    { 
      icon: Heart, 
      title: 'Mindful Heart', 
      description: '100 gratitude entries', 
      earned: false,
      color: 'text-pink-400'
    },
    { 
      icon: Target, 
      title: 'Goal Getter', 
      description: 'Achieved all weekly goals', 
      earned: true,
      color: 'text-green-400'
    },
    { 
      icon: Calendar, 
      title: 'Consistency King', 
      description: '60 days of activity', 
      earned: false,
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 text-white">
      <h3 className="text-lg font-bold mb-4">Achievements</h3>
      
      <div className="grid grid-cols-2 gap-4">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          
          return (
            <div
              key={index}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                achievement.earned
                  ? 'bg-gray-700/50 border-sage'
                  : 'bg-gray-700/20 border-gray-600 opacity-60'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <Icon 
                  size={24} 
                  className={`mb-2 ${
                    achievement.earned ? achievement.color : 'text-gray-500'
                  }`} 
                />
                <h4 className="font-semibold text-sm mb-1">{achievement.title}</h4>
                <p className="text-xs text-gray-400">{achievement.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsGrid;