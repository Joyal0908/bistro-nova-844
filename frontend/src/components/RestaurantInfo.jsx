import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const RestaurantInfo = () => {
  const [restaurantInfo, setRestaurantInfo] = useState({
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
  });
  
  const [hasChanges, setHasChanges] = useState(false);
  const [logo, setLogo] = useState(null);
  
  const StoreIcon = Icons?.Store || Icons.HelpCircle;
  const SaveIcon = Icons?.Save || Icons.HelpCircle;
  const UploadIcon = Icons?.Upload || Icons.HelpCircle;
  const GlobeIcon = Icons?.Globe || Icons.HelpCircle;
  const PhoneIcon = Icons?.Phone || Icons.HelpCircle;
  const MailIcon = Icons?.Mail || Icons.HelpCircle;
  
  const handleChange = (field, value) => {
    setRestaurantInfo(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };
  
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
    }
  };
  
  const handleSave = () => {
    console.log('Saving restaurant info:', restaurantInfo);
    setHasChanges(false);
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        {StoreIcon && <StoreIcon size={24} className="text-indigo-600 mr-2" />}
        <h2 className="text-xl font-semibold text-gray-800">Restaurant Information</h2>
      </div>
      
      <div className="space-y-6">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              {logo ? (
                <img src={logo} alt="Restaurant Logo" className="w-full h-full object-cover" />
              ) : (
                <div className="text-gray-400">
                  {StoreIcon && <StoreIcon size={48} />}
                </div>
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-indigo-500 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-600">
              {UploadIcon && <UploadIcon size={16} />}
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Restaurant Name</label>
            <input
              type="text"
              value={restaurantInfo.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter restaurant name"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Phone Number</label>
            <div className="relative">
              {PhoneIcon && <PhoneIcon className="absolute left-3 top-3 text-gray-400" size={16} />}
              <input
                type="tel"
                value={restaurantInfo.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="(555) 123-4567"
              />
            </div>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Address</label>
            <textarea
              value={restaurantInfo.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows="3"
              placeholder="Enter complete address"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email Address</label>
            <div className="relative">
              {MailIcon && <MailIcon className="absolute left-3 top-3 text-gray-400" size={16} />}
              <input
                type="email"
                value={restaurantInfo.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="info@restaurant.com"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Website</label>
            <div className="relative">
              {GlobeIcon && <GlobeIcon className="absolute left-3 top-3 text-gray-400" size={16} />}
              <input
                type="url"
                value={restaurantInfo.website}
                onChange={(e) => handleChange('website', e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="www.restaurant.com"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">GST Number</label>
            <input
              type="text"
              value={restaurantInfo.gstNumber}
              onChange={(e) => handleChange('gstNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="27AABCU9603R1ZX"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">FSSAI Number</label>
            <input
              type="text"
              value={restaurantInfo.fssaiNumber}
              onChange={(e) => handleChange('fssaiNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="12345678901234"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Opening Time</label>
            <input
              type="time"
              value={restaurantInfo.openingTime}
              onChange={(e) => handleChange('openingTime', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Closing Time</label>
            <input
              type="time"
              value={restaurantInfo.closingTime}
              onChange={(e) => handleChange('closingTime', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Currency</label>
            <select
              value={restaurantInfo.currency}
              onChange={(e) => handleChange('currency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Timezone</label>
            <select
              value={restaurantInfo.timezone}
              onChange={(e) => handleChange('timezone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Asia/Kolkata">India Standard Time (IST)</option>
            </select>
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              hasChanges
                ? 'bg-indigo-500 text-white hover:bg-indigo-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {SaveIcon && <SaveIcon size={16} />}
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantInfo;