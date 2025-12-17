import React from 'react';
import * as Icons from 'lucide-react';

const CustomerInfo = ({ customerInfo, setCustomerInfo }) => {
  const UserIcon = Icons?.User || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  
  const handleChange = (field, value) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Customer Info</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Name</label>
          <div className="relative">
            {UserIcon && <UserIcon className="absolute left-3 top-3 text-gray-400" size={16} />}
            <input
              type="text"
              value={customerInfo.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Customer name"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Phone</label>
          <div className="relative">
            {PhoneIcon && <PhoneIcon className="absolute left-3 top-3 text-gray-400" size={16} />}
            <input
              type="tel"
              value={customerInfo.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="Phone number"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-gray-700 text-sm font-medium mb-1">Email (Optional)</label>
          <div className="relative">
            {MailIcon && <MailIcon className="absolute left-3 top-3 text-gray-400" size={16} />}
            <input
              type="email"
              value={customerInfo.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Email address"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/50"
            />
          </div>
        </div>
        
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setCustomerInfo({ name: '', phone: '', email: '' })}
            className="text-sm text-indigo-600 hover:text-indigo-700"
          >
            Clear all fields
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerInfo;