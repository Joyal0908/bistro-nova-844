import React from 'react';
import * as Icons from 'lucide-react';

const QuickStats = () => {
  const UsersIcon = Icons?.Users || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const StarIcon = Icons?.Star || Icons.HelpCircle;
  const UtensilsIcon = Icons?.Utensils || Icons.HelpCircle;
  
  const stats = [
    {
      icon: UsersIcon,
      title: "Total Customers",
      value: "1,284",
      change: "+5.2%",
      color: "text-blue-500"
    },
    {
      icon: ClockIcon,
      title: "Avg. Service Time",
      value: "12 min",
      change: "-2.1%",
      color: "text-green-500"
    },
    {
      icon: StarIcon,
      title: "Customer Rating",
      value: "4.8/5",
      change: "+0.3",
      color: "text-yellow-500"
    },
    {
      icon: UtensilsIcon,
      title: "Tables Occupied",
      value: "24/30",
      change: "80%",
      color: "text-purple-500"
    }
  ];
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Stats</h2>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              {stat.icon && <stat.icon size={20} className={stat.color} />}
              <span className="text-xs text-green-500">{stat.change}</span>
            </div>
            <p className="text-gray-600 text-sm">{stat.title}</p>
            <p className="text-xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickStats;