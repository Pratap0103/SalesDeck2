import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import { initializeStorage } from './utils/dummyDataGenerator';
import { useStore } from './store/useStore';

// Temporary placeholder for unimplemented pages
const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] text-center">
    <div className="bg-blue-50 text-blue-600 p-4 rounded-full mb-4">
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
      </svg>
    </div>
    <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
    <p className="text-slate-500 max-w-md">This module is currently under construction. Please check back later.</p>
  </div>
);

// We will import pages here as we build them
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import Clients from './pages/Clients';
import Vendors from './pages/Vendors';
import GoldenVendors from './pages/GoldenVendors';
import Inventory from './pages/Inventory';
import Orders from './pages/Orders';
import SalesTeam from './pages/SalesTeam';
import Reports from './pages/Reports';
import Targets from './pages/Targets';
import Quotations from './pages/Quotations';
import PurchaseManagement from './pages/PurchaseManagement';
import Payments from './pages/Payments';
import Expenses from './pages/Expenses';
import Tasks from './pages/Tasks';
import CompetitorAnalysis from './pages/CompetitorAnalysis';
import CustomerFeedback from './pages/CustomerFeedback';
import Promotions from './pages/Promotions';
import Commission from './pages/Commission';
import PriceList from './pages/PriceList';
import TerritoryManagement from './pages/TerritoryManagement';
import Documents from './pages/Documents';
import Notifications from './pages/Notifications';
import SalesPipeline from './pages/SalesPipeline';
import Settings from './pages/Settings';
import HelpSupport from './pages/HelpSupport';
import AppCalendar from './pages/AppCalendar';
import AIChat from './pages/AIChat';
import Login from './pages/Login';

function App() {
  const [isReady, setIsReady] = useState(false);
  const { isAuthenticated } = useStore();

  useEffect(() => {
    // Generate dummy data asynchronously so we don't freeze the UI entirely if it takes time
    setTimeout(() => {
      initializeStorage();
      setIsReady(true);
    }, 100);
  }, []);

  if (!isReady) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <h2 className="text-xl font-semibold text-slate-700">Initializing Database...</h2>
        <p className="text-sm text-slate-500 mt-2">Generating realistic dummy data (this only happens once)</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Phase 2: Core Dashboard */}
          <Route index element={<Dashboard />} />
          
          {/* Phase 3: Core Entities */}
          <Route path="leads" element={<Leads />} />
          <Route path="clients" element={<Clients />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="golden-vendors" element={<GoldenVendors />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="orders" element={<Orders />} />

          {/* Phase 4: Extended Modules */}
          <Route path="team" element={<SalesTeam />} />
          <Route path="reports" element={<Reports />} />
          <Route path="targets" element={<Targets />} />
          <Route path="quotations" element={<Quotations />} />
          <Route path="purchases" element={<PurchaseManagement />} />
          <Route path="payments" element={<Payments />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="calendar" element={<AppCalendar />} />
          <Route path="pipeline" element={<SalesPipeline />} />
          <Route path="competitors" element={<CompetitorAnalysis />} />
          <Route path="feedback" element={<CustomerFeedback />} />
          <Route path="promotions" element={<Promotions />} />
          <Route path="rates" element={<PriceList />} />
          <Route path="territory" element={<TerritoryManagement />} />
          <Route path="commissions" element={<Commission />} />
          <Route path="help" element={<HelpSupport />} />

          {/* Phase 5: Advanced & AI Modules */}
          <Route path="ai-chat" element={<AIChat />} />
          <Route path="documents" element={<Documents />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;