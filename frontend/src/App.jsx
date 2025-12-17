import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '@pages/Dashboard';
import Settings from '@pages/Settings';
import Billing from '@pages/Billing';
import Menu from '@pages/Menu';
import Orders from '@pages/Orders';
import Reports from '@pages/Reports';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/billing" element={<Billing />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
}