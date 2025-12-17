import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Header = () => {
  const HomeIcon = Icons?.Home || Icons.HelpCircle;
  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  
  return (
    <header className="bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            {HomeIcon && <HomeIcon size={24} className="text-indigo-600" />}
            <span className="text-xl font-bold text-gray-800">Restaurant POS</span>
          </Link>
          
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 transition-colors">Dashboard</Link>
            <Link to="/orders" className="text-gray-700 hover:text-indigo-600 transition-colors">Orders</Link>
            <Link to="/menu" className="text-gray-700 hover:text-indigo-600 transition-colors">Menu</Link>
            <Link to="/billing" className="text-gray-700 hover:text-indigo-600 transition-colors">Billing</Link>
            <Link to="/reports" className="text-gray-700 hover:text-indigo-600 transition-colors">Reports</Link>
            <Link to="/settings" className="text-gray-700 hover:text-indigo-600 transition-colors">Settings</Link>
          </nav>
          
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            {MenuIcon && <MenuIcon size={24} className="text-gray-700" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;