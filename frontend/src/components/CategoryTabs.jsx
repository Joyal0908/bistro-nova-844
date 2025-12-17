import React from 'react';

const CategoryTabs = ({ categories, selectedCategory, onSelectCategory, itemCounts }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category, index) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedCategory === category
              ? 'bg-indigo-500 text-white shadow-md'
              : 'bg-white/50 text-gray-700 hover:bg-white/70'
          }`}
        >
          {category}
          <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full">
            {itemCounts[index]}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;