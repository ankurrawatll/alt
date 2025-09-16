import React from 'react';
import { Play, Clock, ChevronRight } from 'lucide-react';

interface ExerciseCardProps {
  title: string;
  description: string;
  duration: string;
  image: string;
  category: string;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({
  title,
  description,
  duration,
  image,
  category
}) => {
  const categoryColors = {
    breathing: 'bg-blue-500',
    movement: 'bg-green-500',
    mindfulness: 'bg-purple-500',
    reflection: 'bg-orange-500'
  };

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-200">
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        
        {/* Category Tag */}
        <div className={`absolute top-4 left-4 ${categoryColors[category as keyof typeof categoryColors]} text-white px-3 py-1 rounded-full text-xs font-medium`}>
          {category}
        </div>

        {/* Play Button */}
        <button className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-colors">
            <Play size={24} className="text-white ml-1" />
          </div>
        </button>

        {/* Content Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-lg mb-1">{title}</h3>
          <p className="text-gray-200 text-sm mb-2">{description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Clock size={14} className="text-gray-300" />
              <span className="text-gray-300 text-sm">{duration}</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseCard;