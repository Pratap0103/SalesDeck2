import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Line } from 'recharts';
import { TrendingUp, Target, Activity, DollarSign } from 'lucide-react';

const SalesPipeline = () => {
  const [pipelineData, setPipelineData] = useState([]);
  
  useEffect(() => {
    // Generate static dummy data for the pipeline visualization
    const stageData = [
      { name: 'New Leads', value: 2500000, count: 120 },
      { name: 'Contacted', value: 1800000, count: 85 },
      { name: 'Qualified', value: 1200000, count: 45 },
      { name: 'Proposal', value: 900000, count: 20 },
      { name: 'Negotiation', value: 500000, count: 8 },
    ];
    setPipelineData(stageData);
  }, []);

  const forecastData = [
    { period: 'Next 30 Days', bestCase: 1200000, committed: 800000, worstCase: 400000 },
    { period: '30-60 Days', bestCase: 1500000, committed: 950000, worstCase: 500000 },
    { period: '60-90 Days', bestCase: 2000000, committed: 1200000, worstCase: 700000 },
  ];

  const velocityData = [
    { stage: 'Lead to Contact', days: 2 },
    { stage: 'Contact to Qualify', days: 5 },
    { stage: 'Qualify to Proposal', days: 10 },
    { stage: 'Proposal to Negotiation', days: 14 },
    { stage: 'Negotiation to Won', days: 8 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Sales Pipeline & Forecast</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Visualize stage-wise pipeline value and revenue forecasts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-blue-50/50 border-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2 text-blue-600">
              <DollarSign className="h-5 w-5" />
              <h3 className="font-semibold">Total Pipeline Value</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">₹69,00,000</p>
            <p className="text-sm text-slate-500 mt-2">Across 278 active deals</p>
          </CardContent>
        </Card>
        
        <Card className="bg-emerald-50/50 border-emerald-100">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2 text-emerald-600">
              <Target className="h-5 w-5" />
              <h3 className="font-semibold">Committed Forecast</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">₹29,50,000</p>
            <p className="text-sm text-slate-500 mt-2">Next 90 days</p>
          </CardContent>
        </Card>

        <Card className="bg-amber-50/50 border-amber-100">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2 text-amber-600">
              <TrendingUp className="h-5 w-5" />
              <h3 className="font-semibold">Best Case Scenario</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">₹47,00,000</p>
            <p className="text-sm text-slate-500 mt-2">Next 90 days</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50/50 border-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2 text-purple-600">
              <Activity className="h-5 w-5" />
              <h3 className="font-semibold">Avg. Sales Cycle</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800">39 Days</p>
            <p className="text-sm text-slate-500 mt-2">Lead to Closed Won</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stage-Wise Pipeline Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pipelineData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" tickFormatter={(val) => `₹${val/100000}L`} />
                  <YAxis dataKey="name" type="category" width={90} />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>30/60/90 Day Forecast Scenarios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="period" />
                  <YAxis tickFormatter={(val) => `₹${val/100000}L`} />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  <Legend />
                  <Bar dataKey="committed" name="Committed" fill="#10b981" />
                  <Line type="monotone" dataKey="bestCase" name="Best Case" stroke="#8b5cf6" strokeWidth={3} />
                  <Line type="monotone" dataKey="worstCase" name="Worst Case" stroke="#ef4444" strokeDasharray="5 5" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pipeline Velocity (Days per Stage)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={velocityData}>
                <defs>
                  <linearGradient id="colorDays" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="stage" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="days" stroke="#f59e0b" fillOpacity={1} fill="url(#colorDays)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalesPipeline;
