import React, { useState } from 'react';
import { Filter, ChevronDown } from 'lucide-react';

const FilterBar = () => {
  const [selectedMood, setSelectedMood] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');

  const moods = ['All', 'Happy', 'Calm', 'Anxious', 'Sad', 'Excited'];
  const topics = ['All', 'Meditation', 'Exercise', 'Sleep', 'Stress', 'Gratitude'];

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4">
      <div className="flex items-center space-x-3 mb-4">
        <Filter size={20} className="text-sage" />
        <span className="text-white font-medium">Filter Conversations</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Mood</label>
          <div className="relative">
            <select
              value={selectedMood}
              onChange={(e) => setSelectedMood(e.target.value)}
              className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-sage"
            >
              {moods.map(mood => (
                <option key={mood} value={mood}>{mood}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Topic</label>
          <div className="relative">
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-sage"
            >
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;