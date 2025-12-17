import React from 'react';
import * as Icons from 'lucide-react';

const SalesChart = ({ data, dateRange }) => {
  const maxSales = Math.max(...data.map(d => d.sales));
  const TrendingUpIcon = Icons?.TrendingUp || Icons.HelpCircle;
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Sales Trend</h2>
          <div className="flex items-center text-sm text-gray-600 mt-1">
            {CalendarIcon && <CalendarIcon size={16} className="mr-1" />}
            <span>{dateRange.start} to {dateRange.end}</span>
          </div>
        </div>
        <div className="flex items-center text-green-600">
          {TrendingUpIcon && <TrendingUpIcon size={20} className="mr-1" />}
          <span className="text-sm font-medium">+12.5%</span>
        </div>
      </div>
      
      <div className="mb-6">
        <div className="flex items-end justify-between h-64">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1 mx-1">
              <div className="relative w-full h-48 mb-2">
                <div 
                  className="absolute bottom-0 w-full bg-gradient-to-t from-indigo-500 to-indigo-300 rounded-t-lg transition-all duration-300 hover:from-indigo-600 hover:to-indigo-400"
                  style={{ height: `${(item.sales / maxSales) * 100}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-600 text-center">
                {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </div>
              <div className="text-xs font-medium text-gray-800 mt-1">
                ${item.sales.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600">Total Sales</p>
          <p className="text-lg font-bold text-gray-800">$24,765</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Average Daily</p>
          <p className="text-lg font-bold text-gray-800">$3,538</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Growth Rate</p>
          <p className="text-lg font-bold text-green-600">+12.5%</p>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;