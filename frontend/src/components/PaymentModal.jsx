import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PaymentModal = ({ total, onClose, onPayment }) => {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountReceived, setAmountReceived] = useState('');
  const XIcon = Icons?.X || Icons.HelpCircle;
  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const SmartphoneIcon = Icons?.Smartphone || Icons.HelpCircle;
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onPayment(paymentMethod, parseFloat(amountReceived));
  };
  
  const change = amountReceived ? parseFloat(amountReceived) - total : 0;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Payment</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            {XIcon && <XIcon size={24} />}
          </button>
        </div>
        
        <div className="mb-6">
          <p className="text-gray-600">Total Amount</p>
          <p className="text-3xl font-bold text-gray-800">${total.toFixed(2)}</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('cash')}
                className={`p-3 rounded-lg border-2 flex flex-col items-center space-y-1 ${
                  paymentMethod === 'cash' 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {DollarSignIcon && <DollarSignIcon size={24} className="text-gray-600" />}
                <span className="text-xs">Cash</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-lg border-2 flex flex-col items-center space-y-1 ${
                  paymentMethod === 'card' 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {CreditCardIcon && <CreditCardIcon size={24} className="text-gray-600" />}
                <span className="text-xs">Card</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('mobile')}
                className={`p-3 rounded-lg border-2 flex flex-col items-center space-y-1 ${
                  paymentMethod === 'mobile' 
                    ? 'border-indigo-500 bg-indigo-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {SmartphoneIcon && <SmartphoneIcon size={24} className="text-gray-600" />}
                <span className="text-xs">Mobile</span>
              </button>
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Amount Received</label>
            <input
              type="number"
              step="0.01"
              value={amountReceived}
              onChange={(e) => setAmountReceived(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter amount"
              required
            />
          </div>
          
          {amountReceived && (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between">
                <span>Change</span>
                <span className="font-bold">${change.toFixed(2)}</span>
              </div>
            </div>
          )}
          
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
            >
              Process Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;