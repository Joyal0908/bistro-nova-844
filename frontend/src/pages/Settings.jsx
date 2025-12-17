import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TaxSettings from '../components/TaxSettings';
import PrinterConfig from '../components/PrinterConfig';
import UserManagement from '../components/UserManagement';
import RestaurantInfo from '../components/RestaurantInfo';
import PaymentSettings from '../components/PaymentSettings';
import * as Icons from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('restaurant');
  const [settingsData, setSettingsData] = useState({
    restaurant: {},
    tax: {},
    payment: {},
    printer: {},
    users: []
  });
  const [loading, setLoading] = useState(true);

  const icons = {
    restaurant: Icons?.Store || Icons.HelpCircle,
    tax: Icons?.Calculator || Icons.HelpCircle,
    payment: Icons?.CreditCard || Icons.HelpCircle,
    printer: Icons?.Printer || Icons.HelpCircle,
    users: Icons?.Users || Icons.HelpCircle
  };

  const tabs = [
    { id: 'restaurant', label: 'Restaurant Info', icon: icons.restaurant },
    { id: 'tax', label: 'Tax Settings', icon: icons.tax },
    { id: 'payment', label: 'Payment', icon: icons.payment },
    { id: 'printer', label: 'Printer', icon: icons.printer },
    { id: 'users', label: 'Users', icon: icons.users }
  ];

  // TODO: Connect to the backend API when ready.
  // const fetchSettingsData = async () => {
  //   try {
  //     const response = await fetch('/api/settings');
  //     const data = await response.json();
  //     setSettingsData(data);
  //   } catch (error) {
  //     console.error("Error fetching settings data:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Using mock data for now
  useEffect(() => {
    const mockSettingsData = {
      restaurant: {
        name: 'Delicious Restaurant',
        address: '123 Main Street, City, State 12345',
        phone: '(555) 123-4567',
        email: 'info@delicious.com',
        website: 'www.delicious.com',
        gstNumber: '27AABCU9603R1ZX',
        fssaiNumber: '12345678901234',
        openingTime: '07:00',
        closingTime: '22:00',
        currency: 'USD',
        timezone: 'America/New_York'
      },
      tax: {
        cgstRate: 6,
        sgstRate: 6,
        igstRate: 0,
        gstNumber: '27AABCU9603R1ZX',
        taxType: 'inclusive',
        enableGST: true
      },
      payment: {
        methods: [
          { id: 1, name: 'Cash', enabled: true, type: 'cash' },
          { id: 2, name: 'Credit/Debit Card', enabled: true, type: 'card' },
          { id: 3, name: 'UPI', enabled: true, type: 'upi' },
          { id: 4, name: 'Net Banking', enabled: false, type: 'netbanking' }
        ],
        cardSettings: {
          merchantId: 'MERCHANT123',
          apiKey: 'APIKEY456',
          sandboxMode: true,
          autoSettle: true
        },
        upiSettings: {
          vpa: 'restaurant@upi',
          merchantCode: '123456',
          enabled: true
        }
      },
      printer: {
        printers: [
          { id: 1, name: 'Kitchen Printer', type: 'thermal', ip: '192.168.1.100', port: 9100, status: 'online' },
          { id: 2, name: 'Receipt Printer', type: 'thermal', ip: '192.168.1.101', port: 9100, status: 'offline' },
          { id: 3, name: 'Bill Printer', type: 'laser', ip: '192.168.1.102', port: 9100, status: 'online' }
        ]
      },
      users: [
        { id: 1, name: 'John Doe', email: 'john@restaurant.com', role: 'admin', status: 'active', lastLogin: '2024-01-15 14:30' },
        { id: 2, name: 'Jane Smith', email: 'jane@restaurant.com', role: 'manager', status: 'active', lastLogin: '2024-01-15 12:15' },
        { id: 3, name: 'Mike Johnson', email: 'mike@restaurant.com', role: 'cashier', status: 'inactive', lastLogin: '2024-01-14 18:45' }
      ]
    };
    
    setTimeout(() => {
      setSettingsData(mockSettingsData);
      setLoading(false);
    }, 1000);
  }, []);

  const updateSettings = (category, data) => {
    // TODO: Connect to backend API
    setSettingsData(prev => ({
      ...prev,
      [category]: data
    }));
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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Settings</h1>
          <p className="text-gray-600">Configure your restaurant POS system</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Configuration</h3>
              <nav className="space-y-2">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'bg-indigo-500 text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {tab.icon && <tab.icon size={16} />}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            {activeTab === 'restaurant' && (
              <RestaurantInfo 
                data={settingsData.restaurant}
                onUpdate={(data) => updateSettings('restaurant', data)}
              />
            )}
            {activeTab === 'tax' && (
              <TaxSettings 
                data={settingsData.tax}
                onUpdate={(data) => updateSettings('tax', data)}
              />
            )}
            {activeTab === 'payment' && (
              <PaymentSettings 
                data={settingsData.payment}
                onUpdate={(data) => updateSettings('payment', data)}
              />
            )}
            {activeTab === 'printer' && (
              <PrinterConfig 
                data={settingsData.printer}
                onUpdate={(data) => updateSettings('printer', data)}
              />
            )}
            {activeTab === 'users' && (
              <UserManagement 
                data={settingsData.users}
                onUpdate={(data) => updateSettings('users', data)}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Settings;