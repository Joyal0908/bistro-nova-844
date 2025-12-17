import React from 'react';
import * as Icons from 'lucide-react';

const OrderStatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        icon: 'Clock',
        color: 'bg-yellow-100 text-yellow-800',
        dot: 'bg-yellow-400'
      },
      preparing: {
        icon: 'ChefHat',
        color: 'bg-blue-100 text-blue-800',
        dot: 'bg-blue-400'
      },
      ready: {
        icon: 'CheckCircle',
        color: 'bg-green-100 text-green-800',
        dot: 'bg-green-400'
      },
      completed: {
        icon: 'Check',
        color: 'bg-gray-100 text-gray-800',
        dot: 'bg-gray-400'
      },
      cancelled: {
        icon: 'XCircle',
        color: 'bg-red-100 text-red-800',
        dot: 'bg-red-400'
      }
    };
    return configs[status] || configs.pending;
  };
  
  const config = getStatusConfig(status);
  const IconComponent = config.icon ? (Icons?.[config.icon] || Icons.HelpCircle) : null;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      <span className={`w-2 h-2 mr-1 rounded-full ${config.dot}`}></span>
      {IconComponent && <IconComponent size={12} className="mr-1" />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default OrderStatusBadge;