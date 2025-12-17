import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';
import * as Icons from 'lucide-react';

const OrderList = ({ orders, onStatusUpdate, onSelectOrder, selectedOrder }) => {
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const TableIcon = Icons?.MapPin || Icons.HelpCircle;
  const ChevronRightIcon = Icons?.ChevronRight || Icons.HelpCircle;
  
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-50 text-yellow-700',
      preparing: 'bg-blue-50 text-blue-700',
      ready: 'bg-green-50 text-green-700',
      completed: 'bg-gray-50 text-gray-700',
      cancelled: 'bg-red-50 text-red-700'
    };
    return colors[status] || 'bg-gray-50 text-gray-700';
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">Order List</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map(order => (
              <tr 
                key={order.id} 
                className={`hover:bg-gray-50 cursor-pointer ${
                  selectedOrder?.id === order.id ? 'bg-indigo-50' : ''
                }`}
                onClick={() => onSelectOrder(order)}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                    <div className="text-xs text-gray-500 flex items-center mt-1">
                      {ClockIcon && <ClockIcon size={12} className="mr-1" />}
                      {order.createdAt}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {UserIcon && <UserIcon size={14} className="text-gray-400 mr-2" />}
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.customerName}</div>
                      <div className="text-xs text-gray-500 flex items-center mt-1">
                        {TableIcon && <TableIcon size={12} className="mr-1" />}
                        Table {order.tableNumber}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {order.items.slice(0, 2).map((item, index) => (
                      <div key={index} className="text-xs">
                        {item.quantity}x {item.name}
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <div className="text-xs text-gray-500">+{order.items.length - 2} more</div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">${order.total.toFixed(2)}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-indigo-600 hover:text-indigo-700 flex items-center">
                    <span className="text-sm">View</span>
                    {ChevronRightIcon && <ChevronRightIcon size={16} className="ml-1" />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {orders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No orders found</p>
        </div>
      )}
    </div>
  );
};

export default OrderList;