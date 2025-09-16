import React from 'react';

interface MoodCardProps {
  emoji: string;
  label: string;
  color: string;
}

const MoodCard: React.FC<MoodCardProps> = ({ emoji, label, color }) => {
  return (
    <button className="flex-shrink-0 bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4 w-20 hover:scale-105 transition-transform duration-200">
      <div className={`${color} rounded-full w-12 h-12 flex items-center justify-center mb-2 mx-auto`}>
        <span className="text-2xl">{emoji}</span>
      </div>
      <p className="text-white text-xs text-center font-medium">{label}</p>
    </button>
  );
};

export default MoodCard;