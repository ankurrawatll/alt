import React from 'react';
import { useTranslation } from 'react-i18next';
import ExerciseCard from '../components/ExerciseCard';

const Exercises = () => {
  const { t } = useTranslation();

  const exercises = [
    {
      title: 'Quick Calm',
      description: '5-minute breathing exercise',
      duration: '5 min',
      image: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'breathing'
    },
    {
      title: 'Stretch & Focus',
      description: 'Gentle stretching with mindfulness',
      duration: '10 min',
      image: 'https://images.pexels.com/photos/3822234/pexels-photo-3822234.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'movement'
    },
    {
      title: 'Mind Body Sync',
      description: 'Connect your mind and body',
      duration: '15 min',
      image: 'https://images.pexels.com/photos/3823486/pexels-photo-3823486.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'mindfulness'
    },
    {
      title: 'Verbal Prompt',
      description: 'Guided self-reflection exercise',
      duration: '8 min',
      image: 'https://images.pexels.com/photos/3820369/pexels-photo-3820369.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'reflection'
    }
  ];

  return (
    <div className="pb-20 pt-6">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{t('exercises')}</h1>
        <p className="text-gray-600">Choose an exercise to start your wellness journey</p>
      </div>

      <div className="px-6 space-y-4">
        {exercises.map((exercise, index) => (
          <ExerciseCard key={index} {...exercise} />
        ))}
      </div>
    </div>
  );
};

export default Exercises;