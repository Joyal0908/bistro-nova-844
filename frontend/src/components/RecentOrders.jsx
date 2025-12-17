import React from 'react';
import * as Icons from 'lucide-react';

const RecentOrders = () => {
  const ClockIcon = Icons?.Clock || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  
  const orders = [
    { id: "#ORD-001", customer: "John Doe", items: "2 Burgers, 1 Fries", amount: "$24.50", status: "Completed", time: "5 min ago" },
    { id: "#ORD-002", customer: "Jane Smith", items: "1 Pizza, 2 Drinks", amount: "$32.00", status: "Preparing", time: "12 min ago" },
    { id: "#ORD-003", customer: "Mike Johnson", items: "3 Tacos, 1 Salad", amount: "$28.75", status: "Completed", time: "18 min ago" },
    { id: "#ORD-004", customer: "Sarah Wilson", items: "1 Pasta, 1 Soup", amount: "$19.50", status: "Delivered", time: "25 min ago" }
  ];
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Preparing': return 'bg-yellow-100 text-yellow-800';
      case 'Delivered': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Recent Orders</h2>
        {ClockIcon && <ClockIcon size={20} className="text-gray-500" />}
      </div>
      
      <div className="space-y-3">
        {orders.map((order, index) => (
          <div key={index} className="border-b border-gray-200 pb-3 last:border-0">
            <div className="flex justify-between items-start mb-1">
              <span className="font-medium text-gray-800">{order.id}</span>
              <span className="text-sm font-semibold text-gray-800">{order.amount}</span>
            </div>
            <p className="text-sm text-gray-600 mb-1">{order.customer}</p>
            <p className="text-xs text-gray-500 mb-2">{order.items}</p>
            <div className="flex justify-between items-center">
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                {CheckCircleIcon && <CheckCircleIcon size={12} className="inline mr-1" />}
                {order.status}
              </span>
              <span className="text-xs text-gray-500">{order.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentOrders;