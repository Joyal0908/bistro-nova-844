import React from 'react';
import * as Icons from 'lucide-react';

const BillPrint = ({ orderItems, customerInfo, total, onClose }) => {
  const PrintIcon = Icons?.Printer || Icons.HelpCircle;
  const DownloadIcon = Icons?.Download || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;
  
  const billDate = new Date().toLocaleDateString();
  const billTime = new Date().toLocaleTimeString();
  const tax = total * 0.08;
  const finalTotal = total + tax;
  
  const handlePrint = () => {
    window.print();
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 print:bg-white">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 max-h-screen overflow-y-auto print:shadow-none print:w-full print:max-w-none">
        <div className="p-6 print:hidden">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Bill Receipt</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              {XIcon && <XIcon size={24} />}
            </button>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
            >
              {PrintIcon && <PrintIcon size={16} />}
              <span>Print</span>
            </button>
            <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              {DownloadIcon && <DownloadIcon size={16} />}
              <span>Download</span>
            </button>
          </div>
        </div>
        
        <div className="p-6 border-t print:border-0">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Restaurant POS</h1>
            <p className="text-sm text-gray-600">123 Main Street, City, State 12345</p>
            <p className="text-sm text-gray-600">Phone: (555) 123-4567</p>
          </div>
          
          <div className="border-b pb-4 mb-4">
            <div className="flex justify-between text-sm">
              <span>Bill #: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              <span>Date: {billDate}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span>Time: {billTime}</span>
              <span>Cashier: John Doe</span>
            </div>
            {customerInfo.name && (
              <div className="mt-2 text-sm">
                <p><strong>Customer:</strong> {customerInfo.name}</p>
                {customerInfo.phone && <p><strong>Phone:</strong> {customerInfo.phone}</p>}
              </div>
            )}
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between font-medium text-sm pb-2 border-b">
              <span>Item</span>
              <span>Amount</span>
            </div>
            {orderItems.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>{item.quantity}x {item.name}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="text-center mt-6 text-sm text-gray-600">
            <p>Thank you for your visit!</p>
            <p>Please come again</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillPrint;