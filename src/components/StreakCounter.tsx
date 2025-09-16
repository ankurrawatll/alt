import React from 'react';
import { useTranslation } from 'react-i18next';
import { Flame } from 'lucide-react';

const StreakCounter = () => {
  const { t } = useTranslation();
  const streak = 7; // Mock data

  return (
    <div className="bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4 text-white h-24 flex flex-col items-center justify-center">
      <div className="flex items-center space-x-2 mb-1">
        <Flame size={20} className="text-orange-400" />
        <span className="text-2xl font-bold">{streak}</span>
      </div>
      <span className="text-xs font-medium text-gray-300">{t('dayStreak')}</span>
    </div>
  );
};

export default StreakCounter;