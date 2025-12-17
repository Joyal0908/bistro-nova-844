import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PaymentSettings = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, name: 'Cash', enabled: true, type: 'cash' },
    { id: 2, name: 'Credit/Debit Card', enabled: true, type: 'card' },
    { id: 3, name: 'UPI', enabled: true, type: 'upi' },
    { id: 4, name: 'Net Banking', enabled: false, type: 'netbanking' }
  ]);
  
  const [cardSettings, setCardSettings] = useState({
    merchantId: 'MERCHANT123',
    apiKey: 'APIKEY456',
    sandboxMode: true,
    autoSettle: true
  });
  
  const [upiSettings, setUpiSettings] = useState({
    vpa: 'restaurant@upi',
    merchantCode: '123456',
    enabled: true
  });
  
  const CreditCardIcon = Icons?.CreditCard || Icons.HelpCircle;
  const SmartphoneIcon = Icons?.Smartphone || Icons.HelpCircle;
  const DollarSignIcon = Icons?.DollarSign || Icons.HelpCircle;
  const SettingsIcon = Icons?.Settings || Icons.HelpCircle;
  const ToggleLeftIcon = Icons?.ToggleLeft || Icons.HelpCircle;
  const ToggleRightIcon = Icons?.ToggleRight || Icons.HelpCircle;
  
  const togglePaymentMethod = (id) => {
    setPaymentMethods(paymentMethods.map(method => 
      method.id === id ? { ...method, enabled: !method.enabled } : method
    ));
  };
  
  const handleCardSettingChange = (field, value) => {
    setCardSettings(prev => ({ ...prev, [field]: value }));
  };
  
  const handleUPISettingChange = (field, value) => {
    setUpiSettings(prev => ({ ...prev, [field]: value }));
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        {CreditCardIcon && <CreditCardIcon size={24} className="text-indigo-600 mr-2" />}
        <h2 className="text-xl font-semibold text-gray-800">Payment Settings</h2>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="font-medium text-gray-800 mb-4">Payment Methods</h3>
          <div className="space-y-3">
            {paymentMethods.map(method => (
              <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    method.type === 'cash' ? 'bg-green-100' :
                    method.type === 'card' ? 'bg-blue-100' :
                    method.type === 'upi' ? 'bg-purple-100' :
                    'bg-gray-100'
                  }`}>
                    {method.type === 'cash' && DollarSignIcon && <DollarSignIcon size={20} className="text-green-600" />}
                    {method.type === 'card' && CreditCardIcon && <CreditCardIcon size={20} className="text-blue-600" />}
                    {method.type === 'upi' && SmartphoneIcon && <SmartphoneIcon size={20} className="text-purple-600" />}
                    {method.type === 'netbanking' && GlobeIcon && <GlobeIcon size={20} className="text-gray-600" />}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">{method.name}</h4>
                    <p className="text-sm text-gray-600">Accept {method.name.toLowerCase()} payments</p>
                  </div>
                </div>
                <button
                  onClick={() => togglePaymentMethod(method.id)}
                  className="flex items-center"
                >
                  {method.enabled ? (
                    <>{ToggleRightIcon && <ToggleRightIcon size={24} className="text-green-500" />}</>
                  ) : (
                    <>{ToggleLeftIcon && <ToggleLeftIcon size={24} className="text-gray-400" />}</>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t pt-6">
          <h3 className="font-medium text-gray-800 mb-4">Card Payment Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Merchant ID</label>
              <input
                type="text"
                value={cardSettings.merchantId}
                onChange={(e) => handleCardSettingChange('merchantId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter merchant ID"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-1">API Key</label>
              <input
                type="password"
                value={cardSettings.apiKey}
                onChange={(e) => handleCardSettingChange('apiKey', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter API key"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-800">Sandbox Mode</h4>
                <p className="text-sm text-gray-600">Use test environment for transactions</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={cardSettings.sandboxMode}
                  onChange={(e) => handleCardSettingChange('sandboxMode', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-800">Auto Settle</h4>
                <p className="text-sm text-gray-600">Automatically settle payments</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={cardSettings.autoSettle}
                  onChange={(e) => handleCardSettingChange('autoSettle', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </div>
        </div>
        
        <div className="border-t pt-6">
          <h3 className="font-medium text-gray-800 mb-4">UPI Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">UPI VPA</label>
              <input
                type="text"
                value={upiSettings.vpa}
                onChange={(e) => handleUPISettingChange('vpa', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="restaurant@upi"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-1">Merchant Code</label>
              <input
                type="text"
                value={upiSettings.merchantCode}
                onChange={(e) => handleUPISettingChange('merchantCode', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="123456"
              />
            </div>
          </div>
        </div>
        
        <div className="border-t pt-6">
          <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">
            {SettingsIcon && <SettingsIcon size={16} />}
            <span>Save Payment Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSettings;