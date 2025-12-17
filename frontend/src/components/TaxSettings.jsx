import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const TaxSettings = () => {
  const [taxSettings, setTaxSettings] = useState({
    cgstRate: 6,
    sgstRate: 6,
    igstRate: 0,
    gstNumber: '27AABCU9603R1ZX',
    taxType: 'inclusive',
    enableGST: true
  });
  
  const [hasChanges, setHasChanges] = useState(false);
  
  const CalculatorIcon = Icons?.Calculator || Icons.HelpCircle;
  const SaveIcon = Icons?.Save || Icons.HelpCircle;
  const RefreshIcon = Icons?.RefreshCw || Icons.HelpCircle;
  
  const handleChange = (field, value) => {
    setTaxSettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };
  
  const handleSave = () => {
    console.log('Saving tax settings:', taxSettings);
    setHasChanges(false);
  };
  
  const handleReset = () => {
    setTaxSettings({
      cgstRate: 6,
      sgstRate: 6,
      igstRate: 0,
      gstNumber: '27AABCU9603R1ZX',
      taxType: 'inclusive',
      enableGST: true
    });
    setHasChanges(false);
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        {CalculatorIcon && <CalculatorIcon size={24} className="text-indigo-600 mr-2" />}
        <h2 className="text-xl font-semibold text-gray-800">Tax Settings</h2>
      </div>
      
      <div className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h3 className="font-medium text-gray-800">Enable GST</h3>
            <p className="text-sm text-gray-600">Turn on GST calculation for all transactions</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={taxSettings.enableGST}
              onChange={(e) => handleChange('enableGST', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>
        
        {taxSettings.enableGST && (
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">GST Number</label>
              <input
                type="text"
                value={taxSettings.gstNumber}
                onChange={(e) => handleChange('gstNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter GST number"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">CGST Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={taxSettings.cgstRate}
                  onChange={(e) => handleChange('cgstRate', parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="0"
                  max="100"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-2">SGST Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={taxSettings.sgstRate}
                  onChange={(e) => handleChange('sgstRate', parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="0"
                  max="100"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-2">IGST Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={taxSettings.igstRate}
                  onChange={(e) => handleChange('igstRate', parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="0"
                  max="100"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-2">Tax Type</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="taxType"
                    value="inclusive"
                    checked={taxSettings.taxType === 'inclusive'}
                    onChange={(e) => handleChange('taxType', e.target.value)}
                    className="mr-2"
                  />
                  Tax Inclusive
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="taxType"
                    value="exclusive"
                    checked={taxSettings.taxType === 'exclusive'}
                    onChange={(e) => handleChange('taxType', e.target.value)}
                    className="mr-2"
                  />
                  Tax Exclusive
                </label>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            {RefreshIcon && <RefreshIcon size={16} />}
            <span>Reset</span>
          </button>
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

export default TaxSettings;