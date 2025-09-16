import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Heart, Target, Sparkles } from 'lucide-react';

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    {
      title: 'Welcome to SpeakMind',
      subtitle: 'Your mental wellness companion',
      image: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Heart
    },
    {
      title: 'Track Your Journey',
      subtitle: 'Monitor moods, build streaks, grow mindfully',
      image: 'https://images.pexels.com/photos/3820369/pexels-photo-3820369.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Target
    },
    {
      title: 'Find Your Peace',
      subtitle: 'Meditation, exercises, and AI guidance',
      image: 'https://images.pexels.com/photos/3820370/pexels-photo-3820370.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Sparkles
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/home');
    }
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${currentStepData.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-6 text-white">
        {/* Skip button */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate('/home')}
            className="text-white/80 hover:text-white transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-full p-6 mb-8">
            <Icon size={48} className="text-sage" />
          </div>
          
          <h1 className="text-3xl font-bold mb-4 animate-fade-in">
            {currentStepData.title}
          </h1>
          
          <p className="text-lg text-white/90 mb-8 animate-fade-in">
            {currentStepData.subtitle}
          </p>

          {/* Step indicators */}
          <div className="flex space-x-2 mb-8">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-8 rounded-full transition-all duration-300 ${
                  index === currentStep ? 'bg-sage' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="w-full bg-gray-900/80 backdrop-blur-sm text-white py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-gray-800/80 transition-colors"
        >
          <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;