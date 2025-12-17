import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const MenuItems = ({ onAddToOrder }) => {
  const SearchIcon = Icons?.Search || Icons.HelpCircle;
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = ['All', 'Burgers', 'Pizza', 'Drinks', 'Desserts', 'Salads'];
  
  const menuItems = [
    { id: 1, name: 'Classic Burger', category: 'Burgers', price: 12.99, image: '🍔' },
    { id: 2, name: 'Margherita Pizza', category: 'Pizza', price: 14.99, image: '🍕' },
    { id: 3, name: 'Caesar Salad', category: 'Salads', price: 8.99, image: '🥗' },
    { id: 4, name: 'French Fries', category: 'Burgers', price: 4.99, image: '🍟' },
    { id: 5, name: 'Coca Cola', category: 'Drinks', price: 2.99, image: '🥤' },
    { id: 6, name: 'Chocolate Cake', category: 'Desserts', price: 6.99, image: '🍰' },
    { id: 7, name: 'Grilled Chicken', category: 'Salads', price: 15.99, image: '🍗' },
    { id: 8, name: 'Pepperoni Pizza', category: 'Pizza', price: 16.99, image: '🍕' }
  ];
  
  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Menu Items</h2>
      
      <div className="mb-4">
        <div className="relative mb-3">
          {SearchIcon && <SearchIcon className="absolute left-3 top-3 text-gray-400" size={20} />}
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-indigo-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="text-4xl mb-2 text-center">{item.image}</div>
            <h3 className="font-medium text-gray-800 text-sm mb-1">{item.name}</h3>
            <p className="text-xs text-gray-500 mb-2">{item.category}</p>
            <div className="flex justify-between items-center">
              <span className="font-bold text-indigo-600">${item.price}</span>
              <button
                onClick={() => onAddToOrder(item)}
                className="bg-indigo-500 text-white p-1 rounded-lg hover:bg-indigo-600 transition-colors"
              >
                {PlusIcon && <PlusIcon size={16} />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuItems;