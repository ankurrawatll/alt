import React from 'react';
import { Settings, Calendar, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ProfileCard = () => {
  const { i18n } = useTranslation();
  
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'mr', name: 'मराठी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' }
  ];

  return (
    <div 
      className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 text-white relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=800)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-gray-900/80"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-4">
            <img
              src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150"
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border-3 border-sage"
            />
            <div>
              <h2 className="text-xl font-bold">Sarah Johnson</h2>
              <p className="text-gray-300">Wellness Enthusiast</p>
              <div className="flex items-center space-x-1 mt-1">
                <Calendar size={14} className="text-sage" />
                <span className="text-sm text-gray-300">Joined Dec 2024</span>
              </div>
            </div>
          </div>
          <button className="text-gray-300 hover:text-white">
            <Settings size={20} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-sage">47</p>
            <p className="text-sm text-gray-300">Days Active</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-sage">152</p>
            <p className="text-sm text-gray-300">Sessions</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-sage">7</p>
            <p className="text-sm text-gray-300">Streak</p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="border-t border-gray-600 pt-4">
          <div className="flex items-center space-x-2 mb-3">
            <Globe size={16} className="text-sage" />
            <span className="text-sm font-medium">Language</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => i18n.changeLanguage(lang.code)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  i18n.language === lang.code
                    ? 'bg-sage text-gray-800'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;