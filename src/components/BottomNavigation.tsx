import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Dumbbell, Video, Users, User } from 'lucide-react';

const BottomNavigation = () => {
  const { t } = useTranslation();

  const navItems = [
    { path: '/home', icon: Home, label: t('home') },
    { path: '/exercises', icon: Dumbbell, label: t('exercises') },
    { path: '/heygen', icon: Video, label: t('heygen') },
    { path: '/peer', icon: Users, label: t('peer') },
    { path: '/profile', icon: User, label: t('profile') },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-gray-900/90 backdrop-blur-md border-t border-gray-800">
      <div className="flex justify-around items-center py-2">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'text-sage bg-gray-800/50'
                  : 'text-gray-400 hover:text-white'
              }`
            }
          >
            <Icon size={20} />
            <span className="text-xs mt-1">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;