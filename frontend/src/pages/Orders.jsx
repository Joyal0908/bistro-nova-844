import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import OrderList from '../components/OrderList';
import OrderCard from '../components/OrderCard';
import OrderStatusBadge from '../components/OrderStatusBadge';
import OrderDetails from '../components/OrderDetails';
import KitchenDisplay from '../components/KitchenDisplay';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [loading, setLoading] = useState(true);
  
  const statusOptions = ['all', 'pending', 'preparing', 'ready', 'completed', 'cancelled'];
  
  // TODO: Connect to the backend API when ready.
  // const fetchOrders = async () => {
  //   try {
  //     const response = await fetch('/api/orders');
  //     const data = await response.json();
  //     setOrders(data.orders);
  //   } catch (error) {
  //     console.error("Error fetching orders:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Using mock data for now
  useEffect(() => {
    const mockOrders = [
      { id: 1, orderNumber: 'ORD-001', customerName: 'John Doe', items: [{ name: 'Burger', quantity: 2, price: 12.99 }, { name: 'Fries', quantity: 1, price: 4.99 }], total: 30.97, status: 'pending', createdAt: '2024-01-15 14:30', tableNumber: 5 },
      { id: 2, orderNumber: 'ORD-002', customerName: 'Jane Smith', items: [{ name: 'Pizza', quantity: 1, price: 14.99 }, { name: 'Coke', quantity: 2, price: 2.99 }], total: 20.97, status: 'preparing', createdAt: '2024-01-15 14:25', tableNumber: 3 },
      { id: 3, orderNumber: 'ORD-003', customerName: 'Mike Johnson', items: [{ name: 'Salad', quantity: 1, price: 8.99 }, { name: 'Water', quantity: 1, price: 1.99 }], total: 10.98, status: 'completed', createdAt: '2024-01-15 14:20', tableNumber: 7 },
      { id: 4, orderNumber: 'ORD-004', customerName: 'Sarah Wilson', items: [{ name: 'Pasta', quantity: 1, price: 13.99 }, { name: 'Wine', quantity: 1, price: 8.99 }], total: 22.98, status: 'cancelled', createdAt: '2024-01-15 14:15', tableNumber: 2 },
      { id: 5, orderNumber: 'ORD-005', customerName: 'David Brown', items: [{ name: 'Steak', quantity: 1, price: 24.99 }, { name: 'Beer', quantity: 1, price: 5.99 }], total: 30.98, status: 'ready', createdAt: '2024-01-15 14:10', tableNumber: 8 }
    ];
    
    setTimeout(() => {
      setOrders(mockOrders);
      setLoading(false);
    }, 1000);
  }, []);
  
  const filteredOrders = selectedStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedStatus);
  
  const updateOrderStatus = (orderId, newStatus) => {
    // TODO: Connect to backend API
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };
  
  const getStatusCounts = () => {
    const counts = {};
    statusOptions.forEach(status => {
      counts[status] = status === 'all' 
        ? orders.length 
        : orders.filter(order => order.status === status).length;
    });
    return counts;
  };
  
  const statusCounts = getStatusCounts();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Orders Management</h1>
          <p className="text-gray-600">Track and manage all restaurant orders</p>
        </div>
        
        <div className="mb-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {statusOptions.map(status => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === status
                    ? 'bg-indigo-500 text-white shadow-md'
                    : 'bg-white/50 text-gray-700 hover:bg-white/70'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                <span className="ml-2 text-xs bg-white/20 px-2 py-1 rounded-full">
                  {statusCounts[status]}
                </span>
              </button>
            ))}
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'list' 
                  ? 'bg-indigo-500 text-white' 
                  : 'bg-white/50 text-gray-700 hover:bg-white/70'
              }`}
            >
              List View
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'cards' 
                  ? 'bg-indigo-500 text-white' 
                  : 'bg-white/50 text-gray-700 hover:bg-white/70'
              }`}
            >
              Card View
            </button>
            <button
              onClick={() => setViewMode('kitchen')}
              className={`px-4 py-2 rounded-lg ${
                viewMode === 'kitchen' 
                  ? 'bg-indigo-500 text-white' 
                  : 'bg-white/50 text-gray-700 hover:bg-white/70'
              }`}
            >
              Kitchen View
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {viewMode === 'list' && (
              <OrderList
                orders={filteredOrders}
                onStatusUpdate={updateOrderStatus}
                onSelectOrder={setSelectedOrder}
                selectedOrder={selectedOrder}
              />
            )}
            {viewMode === 'cards' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredOrders.map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onStatusUpdate={updateOrderStatus}
                    onSelect={() => setSelectedOrder(order)}
                    isSelected={selectedOrder?.id === order.id}
                  />
                ))}
              </div>
            )}
            {viewMode === 'kitchen' && (
              <KitchenDisplay
                orders={orders.filter(order => ['pending', 'preparing', 'ready'].includes(order.status))}
                onStatusUpdate={updateOrderStatus}
              />
            )}
          </div>
          
          <div>
            {selectedOrder && (
              <OrderDetails
                order={selectedOrder}
                onStatusUpdate={updateOrderStatus}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Orders;