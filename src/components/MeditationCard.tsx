import React, { useState } from 'react';
import { Play, Clock } from 'lucide-react';

interface MeditationCardProps {
  title: string;
  videoId: string;
  duration: string;
  image: string;
}

const MeditationCard: React.FC<MeditationCardProps> = ({ 
  title, 
  videoId, 
  duration, 
  image 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden">
      {!isPlaying ? (
        <div className="relative">
          <img 
            src={image} 
            alt={title}
            className="w-full h-24 object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <button
              onClick={handlePlay}
              className="bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-colors"
            >
              <Play size={20} className="text-white ml-1" />
            </button>
          </div>
        </div>
      ) : (
        <div className="h-24">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      
      <div className="p-3">
        <h3 className="text-white font-medium text-sm mb-1">{title}</h3>
        <div className="flex items-center space-x-1">
          <Clock size={12} className="text-gray-400" />
          <span className="text-gray-400 text-xs">{duration}</span>
        </div>
      </div>
    </div>
  );
};

export default MeditationCard;