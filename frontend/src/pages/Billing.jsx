import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MenuItems from '../components/MenuItems';
import OrderSummary from '../components/OrderSummary';
import PaymentModal from '../components/PaymentModal';
import BillPrint from '../components/BillPrint';
import CustomerInfo from '../components/CustomerInfo';

const Billing = () => {
  const [orderItems, setOrderItems] = useState([]);
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', email: '' });
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showBillPrint, setShowBillPrint] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // TODO: Connect to the backend API when ready.
  // const fetchMenuItems = async () => {
  //   try {
  //     const response = await fetch('/api/billing/menu');
  //     const data = await response.json();
  //     setMenuItems(data.items);
  //   } catch (error) {
  //     console.error("Error fetching menu items:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Using mock data for now
  useEffect(() => {
    const mockMenuItems = [
      { id: 1, name: 'Classic Burger', category: 'Burgers', price: 12.99, image: '🍔', available: true },
      { id: 2, name: 'Margherita Pizza', category: 'Pizza', price: 14.99, image: '🍕', available: true },
      { id: 3, name: 'Caesar Salad', category: 'Salads', price: 8.99, image: '🥗', available: true },
      { id: 4, name: 'French Fries', category: 'Sides', price: 4.99, image: '🍟', available: true },
      { id: 5, name: 'Coca Cola', category: 'Beverages', price: 2.99, image: '🥤', available: true },
      { id: 6, name: 'Chocolate Cake', category: 'Desserts', price: 6.99, image: '🍰', available: true },
      { id: 7, name: 'Grilled Chicken', category: 'Salads', price: 15.99, image: '🍗', available: true },
      { id: 8, name: 'Pepperoni Pizza', category: 'Pizza', price: 16.99, image: '🍕', available: true }
    ];
    
    setTimeout(() => {
      setMenuItems(mockMenuItems);
      setLoading(false);
    }, 1000);
  }, []);

  const addToOrder = (item) => {
    const existingItem = orderItems.find(orderItem => orderItem.id === item.id);
    if (existingItem) {
      setOrderItems(orderItems.map(orderItem => 
        orderItem.id === item.id 
          ? { ...orderItem, quantity: orderItem.quantity + 1 }
          : orderItem
      ));
    } else {
      setOrderItems([...orderItems, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity === 0) {
      setOrderItems(orderItems.filter(item => item.id !== id));
    } else {
      setOrderItems(orderItems.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handlePayment = (paymentMethod, amountReceived) => {
    // TODO: Connect to payment processing API
    console.log('Processing payment:', { paymentMethod, amountReceived, total: calculateTotal() });
    setShowPaymentModal(false);
    setShowBillPrint(true);
  };

  const handleCompleteOrder = () => {
    setOrderItems([]);
    setCustomerInfo({ name: '', phone: '', email: '' });
    setShowBillPrint(false);
  };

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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Billing & POS</h1>
          <p className="text-gray-600">Create orders and process payments quickly</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MenuItems 
              items={menuItems} 
              onAddToOrder={addToOrder} 
            />
          </div>
          
          <div className="space-y-6">
            <CustomerInfo 
              customerInfo={customerInfo} 
              setCustomerInfo={setCustomerInfo} 
            />
            <OrderSummary 
              orderItems={orderItems}
              updateQuantity={updateQuantity}
              total={calculateTotal()}
              onCheckout={() => setShowPaymentModal(true)}
            />
          </div>
        </div>
      </main>
      
      {showPaymentModal && (
        <PaymentModal
          total={calculateTotal()}
          onClose={() => setShowPaymentModal(false)}
          onPayment={handlePayment}
        />
      )}
      
      {showBillPrint && (
        <BillPrint
          orderItems={orderItems}
          customerInfo={customerInfo}
          total={calculateTotal()}
          onClose={handleCompleteOrder}
        />
      )}
      
      <Footer />
    </div>
  );
};

export default Billing;