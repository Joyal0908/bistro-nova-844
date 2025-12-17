import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PriceManager = ({ items, onClose, onUpdate }) => {
  const [priceUpdates, setPriceUpdates] = useState(
    items.map(item => ({ id: item.id, name: item.name, currentPrice: item.price, newPrice: item.price }))
  );
  
  const XIcon = Icons?.X || Icons.HelpCircle;
  const PercentIcon = Icons?.Percent || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  
  const handlePriceChange = (id, newPrice) => {
    setPriceUpdates(priceUpdates.map(update => 
      update.id === id ? { ...update, newPrice: parseFloat(newPrice) || 0 } : update
    ));
  };
  
  const applyPercentageChange = (percentage) => {
    const factor = 1 + (percentage / 100);
    setPriceUpdates(priceUpdates.map(update => ({
      ...update,
      newPrice: (update.currentPrice * factor).toFixed(2)
    })));
  };
  
  const handleSubmit = () => {
    onUpdate(priceUpdates);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-2xl mx-4 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Bulk Price Update</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            {XIcon && <XIcon size={24} />}
          </button>
        </div>
        
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">Quick percentage update:</p>
          <div className="flex space-x-2">
            <button
              onClick={() => applyPercentageChange(5)}
              className="px-3 py-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm"
            >
              +5%
            </button>
            <button
              onClick={() => applyPercentageChange(10)}
              className="px-3 py-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 text-sm"
            >
              +10%
            </button>
            <button
              onClick={() => applyPercentageChange(-5)}
              className="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm"
            >
              -5%
            </button>
            <button
              onClick={() => applyPercentageChange(-10)}
              className="px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm"
            >
              -10%
            </button>
          </div>
        </div>
        
        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
          {priceUpdates.map(update => (
            <div key={update.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="font-medium text-gray-800">{update.name}</span>
              <div className="flex items-center space-x-3">
                <div className="text-sm text-gray-600">
                  <span className="line-through">${update.currentPrice}</span>
                </div>
                <div className="flex items-center">
                  {DollarSignIcon && <DollarSignIcon size={16} className="text-gray-400 mr-1" />}
                  <input
                    type="number"
                    step="0.01"
                    value={update.newPrice}
                    onChange={(e) => handlePriceChange(update.id, e.target.value)}
                    className="w-20 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div className={`text-xs font-medium ${
                  update.newPrice > update.currentPrice ? 'text-green-600' : 
                  update.newPrice < update.currentPrice ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {update.newPrice > update.currentPrice ? '+' : ''}
                  {((update.newPrice - update.currentPrice) / update.currentPrice * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default PriceManager;