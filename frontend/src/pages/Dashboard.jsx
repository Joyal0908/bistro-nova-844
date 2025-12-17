import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SalesCard from '../components/SalesCard';
import QuickStats from '../components/QuickStats';
import RecentOrders from '../components/RecentOrders';
import TodaysSummary from '../components/TodaysSummary';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    sales: [],
    stats: {},
    orders: [],
    summary: {}
  });
  const [loading, setLoading] = useState(true);

  // TODO: Connect to the backend API when ready.
  // const fetchDashboardData = async () => {
  //   try {
  //     const response = await fetch('/api/dashboard');
  //     const data = await response.json();
  //     setDashboardData(data);
  //   } catch (error) {
  //     console.error("Error fetching dashboard data:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Using mock data for now
  useEffect(() => {
    const mockData = {
      sales: [
        { period: 'Breakfast', amount: 684, percentage: 24 },
        { period: 'Lunch', amount: 1432, percentage: 58 },
        { period: 'Dinner', amount: 731, percentage: 30 }
      ],
      stats: {
        totalCustomers: 1284,
        avgServiceTime: '12 min',
        customerRating: '4.8/5',
        tablesOccupied: '24/30'
      },
      orders: [
        { id: 1, orderNumber: 'ORD-001', customerName: 'John Doe', items: '2 Burgers, 1 Fries', amount: 24.50, status: 'completed', time: '5 min ago' },
        { id: 2, orderNumber: 'ORD-002', customerName: 'Jane Smith', items: '1 Pizza, 2 Drinks', amount: 32.00, status: 'preparing', time: '12 min ago' },
        { id: 3, orderNumber: 'ORD-003', customerName: 'Mike Johnson', items: '3 Tacos, 1 Salad', amount: 28.75, status: 'completed', time: '18 min ago' },
        { id: 4, orderNumber: 'ORD-004', customerName: 'Sarah Wilson', items: '1 Pasta, 1 Soup', amount: 19.50, status: 'delivered', time: '25 min ago' }
      ],
      summary: {
        dailyTarget: 3000,
        currentRevenue: 2847,
        achievement: 95,
        peakHour: '1:00 PM - 2:00 PM',
        staffOnDuty: 12
      }
    };
    
    setTimeout(() => {
      setDashboardData(mockData);
      setLoading(false);
    }, 1000);
  }, []);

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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <SalesCard salesData={dashboardData.sales} />
          </div>
          <div>
            <TodaysSummary summary={dashboardData.summary} />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <QuickStats stats={dashboardData.stats} />
          <RecentOrders orders={dashboardData.orders} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;