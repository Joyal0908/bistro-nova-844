import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PrinterConfig = () => {
  const [printers, setPrinters] = useState([
    { id: 1, name: 'Kitchen Printer', type: 'thermal', ip: '192.168.1.100', port: 9100, status: 'online' },
    { id: 2, name: 'Receipt Printer', type: 'thermal', ip: '192.168.1.101', port: 9100, status: 'offline' },
    { id: 3, name: 'Bill Printer', type: 'laser', ip: '192.168.1.102', port: 9100, status: 'online' }
  ]);
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPrinter, setNewPrinter] = useState({ name: '', type: 'thermal', ip: '', port: 9100 });
  
  const PrinterIcon = Icons?.Printer || Icons.HelpCircle;
  const PlusIcon = Icons?.Plus || Icons.HelpCircle;
  const SettingsIcon = Icons?.Settings || Icons.HelpCircle;
  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const XCircleIcon = Icons?.XCircle || Icons.HelpCircle;
  const TrashIcon = Icons?.Trash2 || Icons.HelpCircle;
  const EditIcon = Icons?.Edit2 || Icons.HelpCircle;
  
  const handleAddPrinter = () => {
    if (newPrinter.name && newPrinter.ip) {
      setPrinters([...printers, { ...newPrinter, id: Date.now(), status: 'online' }]);
      setNewPrinter({ name: '', type: 'thermal', ip: '', port: 9100 });
      setShowAddModal(false);
    }
  };
  
  const handleDeletePrinter = (id) => {
    setPrinters(printers.filter(printer => printer.id !== id));
  };
  
  const handleTestPrint = (printer) => {
    console.log('Testing printer:', printer.name);
  };
  
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          {PrinterIcon && <PrinterIcon size={24} className="text-indigo-600 mr-2" />}
          <h2 className="text-xl font-semibold text-gray-800">Printer Configuration</h2>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
        >
          {PlusIcon && <PlusIcon size={16} />}
          <span>Add Printer</span>
        </button>
      </div>
      
      <div className="space-y-4">
        {printers.map(printer => (
          <div key={printer.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-medium text-gray-800">{printer.name}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <span>Type: {printer.type}</span>
                  <span>IP: {printer.ip}:{printer.port}</span>
                  <span className={`flex items-center ${
                    printer.status === 'online' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {printer.status === 'online' ? (
                      <>{CheckCircleIcon && <CheckCircleIcon size={14} className="mr-1" />}Online</>
                    ) : (
                      <>{XCircleIcon && <XCircleIcon size={14} className="mr-1" />}Offline</>
                    )}
                  </span>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleTestPrint(printer)}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                >
                  Test Print
                </button>
                <button className="p-1 text-gray-500 hover:text-gray-700">
                  {SettingsIcon && <SettingsIcon size={16} />}
                </button>
                <button
                  onClick={() => handleDeletePrinter(printer.id)}
                  className="p-1 text-red-500 hover:text-red-700"
                >
                  {TrashIcon && <TrashIcon size={16} />}
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-gray-200">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Paper Width</label>
                <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                  <option>80mm</option>
                  <option>58mm</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Print Speed</label>
                <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                  <option>Fast</option>
                  <option>Normal</option>
                  <option>Slow</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Font Size</label>
                <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Add New Printer</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                {Icons?.X && <Icons.X size={24} />}
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Printer Name</label>
                <input
                  type="text"
                  value={newPrinter.name}
                  onChange={(e) => setNewPrinter({ ...newPrinter, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Kitchen Printer"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-1">Printer Type</label>
                <select
                  value={newPrinter.type}
                  onChange={(e) => setNewPrinter({ ...newPrinter, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="thermal">Thermal</option>
                  <option value="laser">Laser</option>
                  <option value="inkjet">Inkjet</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-1">IP Address</label>
                <input
                  type="text"
                  value={newPrinter.ip}
                  onChange={(e) => setNewPrinter({ ...newPrinter, ip: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="192.168.1.100"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-medium mb-1">Port</label>
                <input
                  type="number"
                  value={newPrinter.port}
                  onChange={(e) => setNewPrinter({ ...newPrinter, port: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="1"
                  max="65535"
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPrinter}
                className="flex-1 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
              >
                Add Printer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrinterConfig;