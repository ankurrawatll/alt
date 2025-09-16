import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      exercises: 'Exercises',
      heygen: 'Reflect',
      peer: 'Connect',
      profile: 'Profile',
      
      // Home Page
      howAreYouFeeling: 'How are you feeling today?',
      askAI: 'Ask our AI assistant',
      dayStreak: 'Day Streak',
      thoughtOfDay: 'Thought of the Day',
      meditation: 'Meditation',
      
      // Moods
      happy: 'Happy',
      calm: 'Calm',
      anxious: 'Anxious',
      sad: 'Sad',
      excited: 'Excited',
      
      // Exercises
      quickCalm: 'Quick Calm',
      stretchFocus: 'Stretch & Focus',
      mindBodySync: 'Mind Body Sync',
      verbalPrompt: 'Verbal Prompt',
      
      // Profile
      achievements: 'Achievements',
      progress: 'Progress',
      rewards: 'Rewards',
      
      // Common
      continue: 'Continue',
      start: 'Start',
      done: 'Done',
      loading: 'Loading...'
    }
  },
  hi: {
    translation: {
      home: 'होम',
      exercises: 'व्यायाम',
      heygen: 'चिंतन',
      peer: 'जुड़ें',
      profile: 'प्रोफाइल',
      howAreYouFeeling: 'आज आप कैसा महसूस कर रहे हैं?',
      askAI: 'हमारे AI सहायक से पूछें',
      dayStreak: 'दिन की श्रृंखला',
      thoughtOfDay: 'आज का विचार',
      meditation: 'ध्यान',
      happy: 'खुश',
      calm: 'शांत',
      anxious: 'चिंतित',
      sad: 'उदास',
      excited: 'उत्साहित'
    }
  },
  mr: {
    translation: {
      home: 'होम',
      exercises: 'व्यायाम',
      heygen: 'चिंतन',
      peer: 'जोडा',
      profile: 'प्रोफाइल'
    }
  },
  te: {
    translation: {
      home: 'హోమ్',
      exercises: 'వ్యాయామాలు',
      heygen: 'ఆలోచన',
      peer: 'కనెక్ట్',
      profile: 'ప్రొఫైల్'
    }
  },
  ta: {
    translation: {
      home: 'ஹோம்',
      exercises: 'பயிற்சிகள்',
      heygen: 'சிந்தனை',
      peer: 'இணைப்பு',
      profile: 'சுயவிவரம்'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;