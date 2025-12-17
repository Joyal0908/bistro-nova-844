import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const ExportButtons = ({ onExport }) => {
  const [showMenu, setShowMenu] = useState(false);
  
  const DownloadIcon = Icons?.Download || Icons.HelpCircle;
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;
  const SpreadsheetIcon = Icons?.Grid || Icons.HelpCircle;
  const ImageIcon = Icons?.Image || Icons.HelpCircle;
  const PrinterIcon = Icons?.Printer || Icons.HelpCircle;
  
  const exportOptions = [
    { format: 'pdf', label: 'Export as PDF', icon: FileTextIcon, color: 'text-red-600' },
    { format: 'excel', label: 'Export as Excel', icon: SpreadsheetIcon, color: 'text-green-600' },
    { format: 'csv', label: 'Export as CSV', icon: FileTextIcon, color: 'text-blue-600' },
    { format: 'png', label: 'Export as PNG', icon: ImageIcon, color: 'text-purple-600' },
    { format: 'print', label: 'Print Report', icon: PrinterIcon, color: 'text-gray-600' }
  ];
  
  const handleExport = (format) => {
    if (format === 'print') {
      window.print();
    } else {
      onExport(format);
    }
    setShowMenu(false);
  };
  
  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center space-x-2 px-4 py-2 bg-white/70 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-shadow"
      >
        {DownloadIcon && <DownloadIcon size={16} />}
        <span className="font-medium">Export</span>
      </button>
      
      {showMenu && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl z-10 border border-gray-100">
          <div className="p-2">
            {exportOptions.map((option, index) => (
              <button
                key={option.format}
                onClick={() => handleExport(option.format)}
                className="w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg hover:bg-gray-50 transition-colors"
              >
                {option.icon && <option.icon size={16} className={option.color} />}
                <span className="text-sm text-gray-700">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportButtons;