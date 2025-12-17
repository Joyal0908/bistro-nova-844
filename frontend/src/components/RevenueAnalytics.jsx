import React from 'react';
import * as Icons from 'lucide-react';

const RevenueAnalytics = ({ data }) => {
  const {
    totalRevenue,
    averageOrderValue,
    totalOrders,
    peakHour,
    topCategory,
    growth
  } = data;
  
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const TrendingUpIcon = Icons?.TrendingUp || Icons.HelpCircle;
  const ShoppingBagIcon = Icons?.ShoppingBag || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const AwardIcon = Icons?.Award || Icons.HelpCircle;
  
  const metrics = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      icon: DollarSignIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: growth
    },
    {
      label: 'Average Order Value',
      value: `$${averageOrderValue}`,
      icon: TrendingUpIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+5.2%'
    },
    {
      label: 'Total Orders',
      value: totalOrders.toLocaleString(),
      icon: ShoppingBagIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+8.1%'
    },
    {
      label: 'Peak Hour',
      value: peakHour,
      icon: ClockIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: '42 orders'
    },
    {
      label: 'Top Category',
      value: topCategory,
      icon: AwardIcon,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      change: '35% share'
    }
  ];
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        {TrendingUpIcon && <TrendingUpIcon size={24} className="text-indigo-600 mr-2" />}
        <h2 className="text-xl font-semibold text-gray-800">Revenue Analytics</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <div key={index} className={`p-4 rounded-lg ${metric.bgColor}`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                {metric.icon && <metric.icon size={20} className={metric.color} />}
              </div>
              <span className="text-xs font-medium text-green-600">{metric.change}</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">{metric.label}</p>
              <p className={`text-xl font-bold ${metric.color}`}>{metric.value}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t pt-6">
        <h3 className="font-semibold text-gray-800 mb-4">Daily Revenue Breakdown</h3>
        <div className="space-y-3">
          {[
            { time: 'Breakfast (7-11 AM)', revenue: 684, percentage: 28 },
            { time: 'Lunch (12-3 PM)', revenue: 1432, percentage: 58 },
            { time: 'Dinner (6-10 PM)', revenue: 731, percentage: 30 }
          ].map((period, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{period.time}</span>
                  <span className="font-medium">${period.revenue}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                    style={{ width: `${period.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RevenueAnalytics;