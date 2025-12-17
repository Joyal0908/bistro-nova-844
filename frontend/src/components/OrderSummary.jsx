import React from 'react';
import * as Icons from 'lucide-react';

const OrderSummary = ({ orderItems, updateQuantity, total, onCheckout }) => {
  const MinusIcon = Icons?.Minus || Icons.HelpCircle;
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  const TrashIcon = Icons?.Trash2 || Icons.HelpCircle;
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
      
      {orderItems.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No items added yet</p>
      ) : (
        <>
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
            {orderItems.map(item => (
              <div key={item.id} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800 text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-500">${item.price} each</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300"
                  >
                    {MinusIcon && <MinusIcon size={14} />}
                  </button>
                  <span className="font-medium w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 rounded bg-gray-200 hover:bg-gray-300"
                  >
                    {PlusIcon && <PlusIcon size={14} />}
                  </button>
                  <button
                    onClick={() => updateQuantity(item.id, 0)}
                    className="p-1 rounded text-red-500 hover:bg-red-50"
                  >
                    {TrashIcon && <TrashIcon size={14} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax (8%)</span>
              <span className="font-medium">${(total * 0.08).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${(total * 1.08).toFixed(2)}</span>
            </div>
          </div>
          
          <button
            onClick={onCheckout}
            className="w-full mt-4 bg-indigo-500 text-white py-3 rounded-lg font-medium hover:bg-indigo-600 transition-colors"
          >
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
};

export default OrderSummary;