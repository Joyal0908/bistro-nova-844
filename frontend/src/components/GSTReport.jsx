import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const GSTReport = ({ data, dateRange }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const CalculatorIcon = Icons?.Calculator || Icons.HelpCircle;
  const PercentIcon = Icons?.Percent || Icons.HelpCircle;
  const DownloadIcon = Icons?.Download || Icons.HelpCircle;
  
  const gstBreakdown = [
    { category: 'Total Sales', amount: data.totalSales, tax: 'N/A' },
    { category: 'CGST (6%)', amount: data.cgst, tax: '6%' },
    { category: 'SGST (6%)', amount: data.sgst, tax: '6%' },
    { category: 'IGST (0%)', amount: data.igst, tax: '0%' },
    { category: 'Total GST', amount: data.totalGST, tax: '12%' },
    { category: 'Taxable Amount', amount: data.taxableAmount, tax: 'Net' }
  ];
  
  const handleDownloadGSTReport = () => {
    console.log('Downloading GST report...');
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          {FileTextIcon && <FileTextIcon size={24} className="text-indigo-600 mr-2" />}
          <h2 className="text-xl font-semibold text-gray-800">GST Report</h2>
        </div>
        <button
          onClick={handleDownloadGSTReport}
          className="flex items-center space-x-2 px-3 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 text-sm"
        >
          {DownloadIcon && <DownloadIcon size={16} />}
          <span>Download</span>
        </button>
      </div>
      
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-gray-600">
            {CalendarIcon && <CalendarIcon size={16} className="mr-1" />}
            <span className="text-sm">Period: {dateRange.start} to {dateRange.end}</span>
          </div>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">GST Summary</h3>
          <div className="space-y-3">
            {gstBreakdown.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <span className="text-gray-700 font-medium">{item.category}</span>
                  {item.tax !== 'N/A' && (
                    <span className="ml-2 text-xs text-gray-500">({item.tax})</span>
                  )}
                </div>
                <span className={`font-bold ${
                  item.category.includes('Total') ? 'text-indigo-600' : 'text-gray-800'
                }`}>
                  ${item.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">Tax Calculation</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
              <div className="flex items-center mb-2">
                {CalculatorIcon && <CalculatorIcon size={16} className="text-indigo-600 mr-2" />}
                <span className="font-medium text-gray-800">Tax Breakdown</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Amount:</span>
                  <span className="font-medium">${data.taxableAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">CGST (6%):</span>
                  <span className="font-medium">${data.cgst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">SGST (6%):</span>
                  <span className="font-medium">${data.sgst.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span className="text-gray-800">Total with GST:</span>
                  <span className="text-indigo-600">${data.totalSales.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center mb-2">
                {PercentIcon && <PercentIcon size={16} className="text-yellow-600 mr-2" />}
                <span className="font-medium text-yellow-800">GST Rate Summary</span>
              </div>
              <div className="text-sm text-yellow-700">
                <p>• CGST: 6% on intrastate supplies</p>
                <p>• SGST: 6% on intrastate supplies</p>
                <p>• Total GST: 12% on restaurant services</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">GST Number: 27AABCU9603R1ZX</p>
          <p className="text-xs text-gray-500">This report is generated for tax purposes and includes all applicable GST components.</p>
        </div>
      </div>
    </div>
  );
};

export default GSTReport;