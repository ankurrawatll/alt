import React, { useState } from 'react';
import { Send, Heart } from 'lucide-react';

const DailyReflectionForm = () => {
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState('');

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 text-white">
      <div className="flex items-center space-x-3 mb-6">
        <Heart size={24} className="text-sage" />
        <h2 className="text-xl font-bold">Today's Reflection</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            How are you feeling today?
          </label>
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Share your thoughts and feelings..."
            className="w-full bg-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sage resize-none"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            What are you grateful for today?
          </label>
          <textarea
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="List three things you're grateful for..."
            className="w-full bg-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sage resize-none"
            rows={3}
          />
        </div>

        <button className="w-full bg-sage hover:bg-sage/80 text-gray-800 py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-colors">
          <Send size={20} />
          <span>Save Reflection</span>
        </button>
      </div>
    </div>
  );
};

export default DailyReflectionForm;