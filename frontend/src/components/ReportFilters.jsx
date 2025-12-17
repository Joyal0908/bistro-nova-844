import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const ReportFilters = ({ onFilterChange }) => {
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedOutlet, setSelectedOutlet] = useState('all');
  
  const CalendarIcon = Icons?.Calendar || Icons.HelpCircle;
  const FilterIcon = Icons?.Filter || Icons.HelpCircle;
  const RefreshIcon = Icons?.RefreshCw || Icons.HelpCircle;
  
  const handleApplyFilters = () => {
    onFilterChange({
      dateRange,
      category: selectedCategory,
      outlet: selectedOutlet
    });
  };
  
  const handleQuickDate = (days) => {
    const end = new Date();
    const start = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    setDateRange({
      start: start.toISOString().split('T')[0],
      end: end.toISOString().split('T')[0]
    });
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-4">
        {FilterIcon && <FilterIcon size={20} className="text-gray-600 mr-2" />}
        <h3 className="font-semibold text-gray-800">Report Filters</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Start Date</label>
          <div className="relative">
            {CalendarIcon && <CalendarIcon size={16} className="absolute left-3 top-3 text-gray-400" />}
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">End Date</label>
          <div className="relative">
            {CalendarIcon && <CalendarIcon size={16} className="absolute left-3 top-3 text-gray-400" />}
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
          >
            <option value="all">All Categories</option>
            <option value="food">Food</option>
            <option value="beverages">Beverages</option>
            <option value="desserts">Desserts</option>
          </select>
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-2">Outlet</label>
          <select
            value={selectedOutlet}
            onChange={(e) => setSelectedOutlet(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
          >
            <option value="all">All Outlets</option>
            <option value="main">Main Outlet</option>
            <option value="downtown">Downtown</option>
            <option value="airport">Airport</option>
          </select>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex space-x-2">
            <button
              onClick={() => handleQuickDate(7)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              Last 7 days
            </button>
            <button
              onClick={() => handleQuickDate(30)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              Last 30 days
            </button>
            <button
              onClick={() => handleQuickDate(90)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              Last 90 days
            </button>
          </div>
          
          <button
            onClick={handleApplyFilters}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
          >
            {RefreshIcon && <RefreshIcon size={16} />}
            <span>Apply Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportFilters;