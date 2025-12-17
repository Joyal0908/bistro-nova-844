import React from 'react';
import * as Icons from 'lucide-react';

const TodaysSummary = () => {
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const TargetIcon = Icons?.Target || Icons.HelpCircle;
  const TrendingUpIcon = Icons?.TrendingUp || Icons.HelpCircle;
  
  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Today's Summary</h2>
        {CalendarIcon && <CalendarIcon size={20} />}
      </div>
      
      <div className="space-y-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm opacity-90">Daily Target</span>
            {TargetIcon && <TargetIcon size={16} />}
          </div>
          <p className="text-2xl font-bold">$3,000</p>
          <div className="mt-2 bg-white/30 rounded-full h-2">
            <div className="bg-white rounded-full h-2 w-4/5"></div>
          </div>
          <p className="text-xs mt-1 opacity-90">95% achieved</p>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm opacity-90">Peak Hour</span>
            {TrendingUpIcon && <TrendingUpIcon size={16} />}
          </div>
          <p className="text-lg font-bold">1:00 PM - 2:00 PM</p>
          <p className="text-xs opacity-90">42 orders</p>
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <p className="text-sm opacity-90 mb-1">Staff on Duty</p>
          <p className="text-lg font-bold">12 Members</p>
        </div>
      </div>
    </div>
  );
};

export default TodaysSummary;