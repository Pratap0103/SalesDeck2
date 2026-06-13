import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { User, Building, Bell, Palette, Database, Shield, Save } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'company', label: 'Company Profile', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'data', label: 'Data Management', icon: Database },
    { id: 'roles', label: 'Roles & Permissions', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">System Settings</h1>
        <p className="text-[hsl(var(--muted-foreground))] mt-1">Manage your account, preferences, and system configurations.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Settings Navigation */}
        <Card className="w-full md:w-64 shrink-0 h-fit">
          <CardContent className="p-3">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'}`} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Settings Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === 'profile' && (
            <Card>
              <CardHeader>
                <CardTitle>User Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-6 mb-6">
                  <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                    JD
                  </div>
                  <div>
                    <button className="btn-secondary text-sm">Change Avatar</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Full Name</label>
                    <input type="text" className="input-field w-full" defaultValue="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <input type="email" className="input-field w-full" defaultValue="john.doe@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Phone Number</label>
                    <input type="text" className="input-field w-full" defaultValue="+91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Role</label>
                    <input type="text" className="input-field w-full bg-slate-50" defaultValue="System Administrator" disabled />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                  <button className="btn-primary flex items-center gap-2"><Save className="h-4 w-4"/> Save Changes</button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'company' && (
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Company Name</label>
                    <input type="text" className="input-field w-full" defaultValue="SalesPro Tech Pvt Ltd" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">GST Number</label>
                    <input type="text" className="input-field w-full" defaultValue="29ABCDE1234F1Z5" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-slate-700">Billing Address</label>
                    <textarea className="input-field w-full h-24" defaultValue="123 Tech Park, Phase 1, Electronic City, Bangalore, Karnataka - 560100" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Support Email</label>
                    <input type="email" className="input-field w-full" defaultValue="support@salesprotech.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Financial Year Start</label>
                    <select className="input-field w-full">
                      <option>April (Indian FY)</option>
                      <option>January (Global)</option>
                    </select>
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                  <button className="btn-primary flex items-center gap-2"><Save className="h-4 w-4"/> Save Company Profile</button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab !== 'profile' && activeTab !== 'company' && (
            <Card>
              <CardContent className="p-12 text-center text-slate-500">
                <tab.icon className="h-12 w-12 mx-auto text-slate-300 mb-4" />
                <h3 className="text-lg font-medium text-slate-700 mb-2">Placeholder Module</h3>
                <p>This settings panel is currently under construction. Please check back in Phase 5 polish.</p>
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
