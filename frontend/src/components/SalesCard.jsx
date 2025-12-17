import React from 'react';
import * as Icons from 'lucide-react';

const SalesCard = () => {
  const TrendingUpIcon = Icons?.TrendingUp || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Sales Overview</h2>
        {TrendingUpIcon && <TrendingUpIcon size={20} className="text-green-500" />}
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-gray-600 text-sm">Today's Revenue</p>
          <p className="text-2xl font-bold text-gray-800">$2,847</p>
          <p className="text-green-500 text-sm">+12.5% from yesterday</p>
        </div>
        <div>
          <p className="text-gray-600 text-sm">Orders</p>
          <p className="text-2xl font-bold text-gray-800">142</p>
          <p className="text-green-500 text-sm">+8.2% from yesterday</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Breakfast</span>
          <span className="font-semibold">$684</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Lunch</span>
          <span className="font-semibold">$1,432</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Dinner</span>
          <span className="font-semibold">$731</span>
        </div>
      </div>
    </div>
  );
};

export default SalesCard;