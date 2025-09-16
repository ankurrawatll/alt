import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Send } from 'lucide-react';

const AIChatBox = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4 text-white hover:bg-gray-700/90 transition-colors h-24 flex flex-col items-center justify-center"
      >
        <MessageCircle size={24} className="text-sage mb-1" />
        <span className="text-xs font-medium text-center">Ask AI</span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full h-2/3 p-6 animate-slide-up">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">AI Assistant</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="flex-1 bg-gray-50 rounded-2xl p-4 mb-4 min-h-48">
              <div className="bg-serenity/30 rounded-xl p-3 mb-3">
                <p className="text-sm text-gray-700">
                  Hi! I'm here to help with your mental wellness journey. 
                  Ask me about stress management, meditation tips, or how you're feeling today.
                </p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-gray-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sage"
              />
              <button className="bg-sage rounded-xl px-4 py-3 hover:bg-sage/80 transition-colors">
                <Send size={20} className="text-gray-800" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatBox;