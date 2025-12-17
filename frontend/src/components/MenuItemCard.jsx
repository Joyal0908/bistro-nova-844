import React from 'react';
import * as Icons from 'lucide-react';

const MenuItemCard = ({ item, onEdit, onDelete, onToggleAvailability }) => {
  const EditIcon = Icons?.Edit2 || Icons.HelpCircle;
  const TrashIcon = Icons?.Trash2 || Icons.HelpCircle;
  const ToggleOnIcon = Icons?.ToggleLeft || Icons.HelpCircle;
  const ToggleOffIcon = Icons?.ToggleRight || Icons.HelpCircle;
  
  return (
    <div className={`bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-4 ${!item.available ? 'opacity-75' : ''}`}>
      <div className="flex justify-between items-start mb-3">
        <div className="text-4xl">{item.image}</div>
        <div className="flex space-x-2">
          <button
            onClick={onEdit}
            className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
          >
            {EditIcon && <EditIcon size={16} />}
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            {TrashIcon && <TrashIcon size={16} />}
          </button>
        </div>
      </div>
      
      <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
      <p className="text-sm text-gray-600 mb-2">{item.description}</p>
      <p className="text-xs text-indigo-600 mb-3">{item.category}</p>
      
      <div className="flex justify-between items-center">
        <span className="text-xl font-bold text-gray-800">${item.price}</span>
        <button
          onClick={onToggleAvailability}
          className="flex items-center space-x-1 text-sm"
        >
          {item.available ? (
            <>
              {ToggleOnIcon && <ToggleOnIcon size={16} className="text-green-500" />}
              <span className="text-green-600">Available</span>
            </>
          ) : (
            <>
              {ToggleOffIcon && <ToggleOffIcon size={16} className="text-gray-400" />}
              <span className="text-gray-500">Unavailable</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MenuItemCard;