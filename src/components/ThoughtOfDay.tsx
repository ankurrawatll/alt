import React from 'react';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';

const ThoughtOfDay = () => {
  const { t } = useTranslation();
  
  const thoughts = [
    "Peace comes from within. Do not seek it without. - Buddha",
    "The mind is everything. What you think you become. - Buddha",
    "Happiness is not something ready made. It comes from your own actions. - Dalai Lama",
    "You yourself, as much as anybody in the entire universe, deserve your love and affection. - Buddha"
  ];
  
  const todayThought = thoughts[Math.floor(Math.random() * thoughts.length)];

  return (
    <div 
      className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 text-white relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=800)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm"></div>
      <div className="relative z-10">
        <div className="flex items-center space-x-2 mb-3">
          <Quote size={20} className="text-sage" />
          <span className="text-sm font-medium text-gray-300">{t('thoughtOfDay')}</span>
        </div>
        <p className="text-white font-medium italic leading-relaxed">
          "{todayThought}"
        </p>
      </div>
    </div>
  );
};

export default ThoughtOfDay;