import React from 'react';
import * as Icons from 'lucide-react';

const Footer = () => {
  const HeartIcon = Icons?.Heart || Icons.HelpCircle;
  
  return (
    <footer className="bg-white/50 backdrop-blur-sm mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-600 text-sm">
            © 2024 Restaurant POS. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm mt-2 md:mt-0">
            Made with {HeartIcon && <HeartIcon size={14} className="inline text-red-500" />} for restaurants
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;