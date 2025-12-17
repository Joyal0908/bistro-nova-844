import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';
import * as Icons from 'lucide-react';

const OrderCard = ({ order, onStatusUpdate, onSelect, isSelected }) => {
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const TableIcon = Icons?.MapPin || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  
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
  
  return (
    <div 
      className={`bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-4 cursor-pointer transition-all ${
        isSelected ? 'ring-2 ring-indigo-500 shadow-xl' : 'hover:shadow-xl'
      }`}
      onClick={onSelect}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-800">{order.orderNumber}</h3>
          <div className="text-xs text-gray-500 flex items-center mt-1">
            {ClockIcon && <ClockIcon size={12} className="mr-1" />}
            {order.createdAt}
          </div>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
      
      <div className="mb-3">
        <div className="flex items-center text-sm text-gray-600 mb-1">
          {UserIcon && <UserIcon size={14} className="mr-2" />}
          <span>{order.customerName}</span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          {TableIcon && <TableIcon size={14} className="mr-2" />}
          <span>Table {order.tableNumber}</span>
        </div>
      </div>
      
      <div className="mb-3">
        <div className="text-sm text-gray-700">
          {order.items.slice(0, 2).map((item, index) => (
            <div key={index} className="text-xs mb-1">
              • {item.quantity}x {item.name}
            </div>
          ))}
          {order.items.length > 2 && (
            <div className="text-xs text-gray-500">+{order.items.length - 2} more items</div>
          )}
        </div>
      </div>
      
      <div className="flex justify-between items-center pt-3 border-t border-gray-200">
        <div className="flex items-center text-lg font-bold text-gray-800">
          {DollarSignIcon && <DollarSignIcon size={16} className="mr-1" />}
          <span>${order.total.toFixed(2)}</span>
        </div>
        
        <div className="flex space-x-1">
          {getStatusActions(order.status).map(action => (
            <button
              key={action}
              onClick={(e) => {
                e.stopPropagation();
                onStatusUpdate(order.id, action);
              }}
              className={`px-2 py-1 text-xs rounded-lg transition-colors ${
                action === 'cancelled' 
                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;