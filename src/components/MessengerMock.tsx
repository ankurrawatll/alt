import React, { useState } from 'react';
import { Send, Heart, MessageCircle } from 'lucide-react';

const MessengerMock = () => {
  const [message, setMessage] = useState('');

  const conversations = [
    {
      id: 1,
      user: 'Sarah M.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      message: 'Just finished my morning meditation. Feeling so much more centered today! 🧘‍♀️',
      time: '5m ago',
      mood: 'calm',
      likes: 12
    },
    {
      id: 2,
      user: 'Alex R.',
      avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=100',
      message: 'Anyone else struggling with anxiety today? Could use some support and tips.',
      time: '12m ago',
      mood: 'anxious',
      likes: 8
    },
    {
      id: 3,
      user: 'Maya K.',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100',
      message: 'Grateful for this community! Your daily check-ins have made such a difference in my life.',
      time: '23m ago',
      mood: 'happy',
      likes: 15
    }
  ];

  const moodColors = {
    happy: 'bg-yellow-400',
    calm: 'bg-blue-400',
    anxious: 'bg-orange-400',
    sad: 'bg-purple-400'
  };

  return (
    <div className="space-y-4">
      {/* Conversations */}
      {conversations.map(conv => (
        <div key={conv.id} className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex space-x-3">
            <img
              src={conv.avatar}
              alt={conv.user}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-white font-medium">{conv.user}</span>
                <div className={`w-2 h-2 rounded-full ${moodColors[conv.mood as keyof typeof moodColors]}`}></div>
                <span className="text-gray-400 text-sm">{conv.time}</span>
              </div>
              <p className="text-gray-200 mb-3">{conv.message}</p>
              <div className="flex items-center justify-between">
                <button className="flex items-center space-x-2 text-gray-400 hover:text-sage transition-colors">
                  <Heart size={16} />
                  <span className="text-sm">{conv.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-400 hover:text-sage transition-colors">
                  <MessageCircle size={16} />
                  <span className="text-sm">Reply</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Message Input */}
      <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4">
        <div className="flex space-x-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your thoughts with the community..."
            className="flex-1 bg-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sage resize-none"
            rows={3}
          />
          <button className="bg-sage hover:bg-sage/80 text-gray-800 px-4 py-3 rounded-xl transition-colors self-end">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessengerMock;