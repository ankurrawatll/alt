import React, { useState } from 'react';
import { Play, Pause, Video } from 'lucide-react';

const HeyGenMock = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden">
      <div 
        className="relative h-64 flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3822234/pexels-photo-3822234.jpeg?auto=compress&cs=tinysrgb&w=800)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 text-center text-white">
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-6 mb-4 mx-auto w-fit">
            <Video size={32} />
          </div>
          
          <h3 className="text-xl font-bold mb-2">AI Wellness Coach</h3>
          <p className="text-gray-200 mb-4">Your personal guide to mindfulness</p>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-sage hover:bg-sage/80 text-gray-800 px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 mx-auto transition-colors"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            <span>{isPlaying ? 'Pause' : 'Start Session'}</span>
          </button>
        </div>
      </div>
      
      {isPlaying && (
        <div className="p-6 bg-gray-900/50">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <div className="flex-1">
              <div className="bg-gray-700 rounded-lg p-3">
                <p className="text-white text-sm">
                  "Welcome to today's mindfulness session. Let's begin with some deep breathing exercises..."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeyGenMock;