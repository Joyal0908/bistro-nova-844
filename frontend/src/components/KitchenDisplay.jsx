import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';
import * as Icons from 'lucide-react';

const KitchenDisplay = ({ orders, onStatusUpdate }) => {
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const TableIcon = Icons?.MapPin || Icons.HelpCircle;
  const AlertCircleIcon = Icons?.AlertCircle || Icons.HelpCircle;
  
  const getPriorityColor = (createdAt) => {
    const orderTime = new Date(createdAt).getTime();
    const currentTime = new Date().getTime();
    const minutesElapsed = (currentTime - orderTime) / (1000 * 60);
    
    if (minutesElapsed > 30) return 'border-red-500 bg-red-50';
    if (minutesElapsed > 20) return 'border-yellow-500 bg-yellow-50';
    return 'border-green-500 bg-green-50';
  };
  
  const getTimeElapsed = (createdAt) => {
    const orderTime = new Date(createdAt).getTime();
    const currentTime = new Date().getTime();
    const minutesElapsed = Math.floor((currentTime - orderTime) / (1000 * 60));
    
    if (minutesElapsed < 1) return 'Just now';
    if (minutesElapsed < 60) return `${minutesElapsed} min ago`;
    return `${Math.floor(minutesElapsed / 60)}h ${minutesElapsed % 60}m ago`;
  };
  
  const priorityOrders = [...orders].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Kitchen Display</h2>
        <div className="flex items-center text-sm text-gray-600">
          {AlertCircleIcon && <AlertCircleIcon size={16} className="mr-1" />}
          <span>Priority by time</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {priorityOrders.map(order => (
          <div 
            key={order.id} 
            className={`p-4 rounded-lg border-2 ${getPriorityColor(order.createdAt)}`}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-gray-800">{order.orderNumber}</h3>
                <div className="text-xs text-gray-600 flex items-center mt-1">
                  {ClockIcon && <ClockIcon size={12} className="mr-1" />}
                  {getTimeElapsed(order.createdAt)}
                </div>
              </div>
              <OrderStatusBadge status={order.status} />
            </div>
            
            <div className="mb-3">
              <div className="flex items-center text-sm text-gray-700 mb-1">
                {UserIcon && <UserIcon size={14} className="mr-2" />}
                <span className="font-medium">{order.customerName}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                {TableIcon && <TableIcon size={14} className="mr-2" />}
                <span>Table {order.tableNumber}</span>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="space-y-1">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="font-medium">
                      {item.quantity}x {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex space-x-2">
              {order.status === 'pending' && (
                <button
                  onClick={() => onStatusUpdate(order.id, 'preparing')}
                  className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
                >
                  Start Cooking
                </button>
              )}
              {order.status === 'preparing' && (
                <button
                  onClick={() => onStatusUpdate(order.id, 'ready')}
                  className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
                >
                  Mark Ready
                </button>
              )}
              {order.status === 'ready' && (
                <button
                  onClick={() => onStatusUpdate(order.id, 'completed')}
                  className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm"
                >
                  Complete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {orders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No active orders in kitchen</p>
        </div>
      )}
    </div>
  );
};

export default KitchenDisplay;