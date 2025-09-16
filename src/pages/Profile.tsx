import React from 'react';
import ProfileCard from '../components/ProfileCard';
import AchievementsGrid from '../components/AchievementsGrid';
import ProgressStatusBar from '../components/ProgressStatusBar';
import RewardCouponsMock from '../components/RewardCouponsMock';

const Profile = () => {
  return (
    <div className="pb-20 pt-6">
      <div className="px-6 space-y-6">
        <ProfileCard />
        <ProgressStatusBar />
        <AchievementsGrid />
        <RewardCouponsMock />
      </div>
    </div>
  );
};

export default Profile;