import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SalesChart from '../components/SalesChart';
import ReportFilters from '../components/ReportFilters';
import ExportButtons from '../components/ExportButtons';
import RevenueAnalytics from '../components/RevenueAnalytics';
import GSTReport from '../components/GSTReport';

const Reports = () => {
  const [dateRange, setDateRange] = useState({ start: '2024-01-01', end: '2024-01-31' });
  const [selectedReport, setSelectedReport] = useState('sales');
  const [salesData, setSalesData] = useState([]);
  const [revenueAnalytics, setRevenueAnalytics] = useState({});
  const [gstData, setGstData] = useState({});
  const [loading, setLoading] = useState(true);

  // TODO: Connect to the backend API when ready.
  // const fetchReportsData = async () => {
  //   try {
  //     const response = await fetch('/api/reports');
  //     const data = await response.json();
  //     setSalesData(data.sales);
  //     setRevenueAnalytics(data.revenue);
  //     setGstData(data.gst);
  //   } catch (error) {
  //     console.error("Error fetching reports data:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // Using mock data for now
  useEffect(() => {
    const mockSalesData = [
      { date: '2024-01-01', sales: 2847, orders: 142 },
      { date: '2024-01-02', sales: 3256, orders: 158 },
      { date: '2024-01-03', sales: 2987, orders: 149 },
      { date: '2024-01-04', sales: 3421, orders: 171 },
      { date: '2024-01-05', sales: 3102, orders: 155 },
      { date: '2024-01-06', sales: 3654, orders: 182 },
      { date: '2024-01-07', sales: 3298, orders: 164 }
    ];
    
    const mockRevenueAnalytics = {
      totalRevenue: 24765,
      averageOrderValue: 16.20,
      totalOrders: 1528,
      peakHour: '1:00 PM - 2:00 PM',
      topCategory: 'Burgers',
      growth: '+12.5%'
    };
    
    const mockGstData = {
      totalSales: 24765,
      cgst: 1485.90,
      sgst: 1485.90,
      igst: 0,
      totalGST: 2971.80,
      taxableAmount: 21793.20
    };
    
    setTimeout(() => {
      setSalesData(mockSalesData);
      setRevenueAnalytics(mockRevenueAnalytics);
      setGstData(mockGstData);
      setLoading(false);
    }, 1000);
  }, []);
  
  const handleFilterChange = (filters) => {
    // TODO: Connect to backend API with new filters
    setDateRange(filters.dateRange);
  };
  
  const handleExport = (format) => {
    // TODO: Connect to export API
    console.log(`Exporting ${selectedReport} report in ${format} format`);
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
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Reports & Analytics</h1>
            <p className="text-gray-600">Generate sales reports and business insights</p>
          </div>
          <ExportButtons onExport={handleExport} />
        </div>
        
        <div className="mb-6">
          <ReportFilters onFilterChange={handleFilterChange} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="lg:col-span-1">
            <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Report Types</h3>
              <div className="space-y-2">
                {[
                  { id: 'sales', label: 'Sales Report' },
                  { id: 'revenue', label: 'Revenue Analytics' },
                  { id: 'gst', label: 'GST Report' }
                ].map(report => (
                  <button
                    key={report.id}
                    onClick={() => setSelectedReport(report.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedReport === report.id
                        ? 'bg-indigo-500 text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {report.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            {selectedReport === 'sales' && (
              <SalesChart data={salesData} dateRange={dateRange} />
            )}
            {selectedReport === 'revenue' && (
              <RevenueAnalytics data={revenueAnalytics} />
            )}
            {selectedReport === 'gst' && (
              <GSTReport data={gstData} dateRange={dateRange} />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Reports;