import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';
import * as Icons from 'lucide-react';

const OrderDetails = ({ order, onStatusUpdate }) => {
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const TableIcon = Icons?.MapPin || Icons.HelpCircle;
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const PrinterIcon = Icons?.Printer || Icons.HelpCircle;
  
  const getStatusActions = (status) => {
    const actions = {
      pending: ['preparing', 'cancelled'],
      preparing: ['ready', 'cancelled'],
      ready: ['completed'],
      completed: [],
      cancelled: []
    };
    return actions[status] || [];
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Order Details</h2>
        <button
          onClick={handlePrint}
          className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
        >
          {PrinterIcon && <PrinterIcon size={20} />}
        </button>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Order Number</span>
          <span className="font-medium text-gray-800">{order.orderNumber}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Status</span>
          <OrderStatusBadge status={order.status} />
        </div>
        
        <div className="border-t pt-4 space-y-3">
          <div className="flex items-center text-gray-700">
            {UserIcon && <UserIcon size={16} className="mr-2" />}
            <span className="font-medium">{order.customerName}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            {TableIcon && <TableIcon size={16} className="mr-2" />}
            <span>Table {order.tableNumber}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            {ClockIcon && <ClockIcon size={16} className="mr-2" />}
            <span>{order.createdAt}</span>
          </div>
        </div>
        
        <div className="border-t pt-4">
          <h3 className="font-medium text-gray-800 mb-3">Order Items</h3>
          <div className="space-y-2">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                <div>
                  <span className="text-gray-800">{item.name}</span>
                  <span className="text-gray-500 text-sm ml-2">x{item.quantity}</span>
                </div>
                <span className="font-medium text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t pt-4">
          <div className="flex justify-between items-center text-lg font-bold">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="border-t pt-4">
          <div className="flex flex-wrap gap-2">
            {getStatusActions(order.status).map(action => (
              <button
                key={action}
                onClick={() => onStatusUpdate(order.id, action)}
                className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                  action === 'cancelled' 
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : action === 'ready' || action === 'completed'
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                Mark as {action}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;