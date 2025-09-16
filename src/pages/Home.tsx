import React from 'react';
import { useTranslation } from 'react-i18next';
import MoodCard from '../components/MoodCard';
import AIChatBox from '../components/AIChatBox';
import StreakCounter from '../components/StreakCounter';
import ThoughtOfDay from '../components/ThoughtOfDay';
import MeditationCard from '../components/MeditationCard';

const Home = () => {
  const { t } = useTranslation();

  const moods = [
    { emoji: '😊', label: t('happy'), color: 'bg-yellow-400' },
    { emoji: '😌', label: t('calm'), color: 'bg-blue-400' },
    { emoji: '😰', label: t('anxious'), color: 'bg-orange-400' },
    { emoji: '😢', label: t('sad'), color: 'bg-purple-400' },
    { emoji: '🤩', label: t('excited'), color: 'bg-pink-400' },
  ];

  const meditations = [
    { 
      title: 'Morning Meditation',
      videoId: 'inpok4MKVLM',
      duration: '10 min',
      image: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      title: 'Stress Relief',
      videoId: 'O-6f5wQXSu8',
      duration: '15 min',
      image: 'https://images.pexels.com/photos/3823486/pexels-photo-3823486.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      title: 'Sleep Stories',
      videoId: 'aYSMnlehNpU',
      duration: '20 min',
      image: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      title: 'Mindful Breathing',
      videoId: '4Bs0qUB3BHQ',
      duration: '8 min',
      image: 'https://images.pexels.com/photos/3820369/pexels-photo-3820369.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="pb-20 pt-6">
      {/* Header */}
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Good Morning!</h1>
        <p className="text-gray-600">{t('howAreYouFeeling')}</p>
      </div>

      {/* Mood Cards */}
      <div className="px-6 mb-8">
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {moods.map((mood, index) => (
            <MoodCard key={index} {...mood} />
          ))}
        </div>
      </div>

      {/* Top Row - Streak and AI Chat */}
      <div className="px-6 mb-6 grid grid-cols-2 gap-4">
        <StreakCounter />
        <AIChatBox />
      </div>

      {/* Thought of Day */}
      <div className="px-6 mb-6">
        <ThoughtOfDay />
      </div>

      {/* Meditation Cards */}
      <div className="px-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">{t('meditation')}</h2>
        <div className="grid grid-cols-2 gap-4">
          {meditations.map((meditation, index) => (
            <MeditationCard key={index} {...meditation} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;