import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Search, Award, TrendingUp, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DataTable from '../components/ui/DataTable';

const GoldenVendors = () => {
  const [vendors, setVendors] = useState([]);
  
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sms_vendors') || '[]');
    // Auto flag golden vendors (monthlyOrders > 5)
    setVendors(data.filter(v => v.isGolden).sort((a, b) => b.revenue - a.revenue));
  }, []);

  // Mock trend data for top golden vendors
  const trendData = [
    { month: 'Jan', orders: 120 },
    { month: 'Feb', orders: 132 },
    { month: 'Mar', orders: 101 },
    { month: 'Apr', orders: 154 },
    { month: 'May', orders: 190 },
    { month: 'Jun', orders: 230 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight flex items-center gap-3">
            <Award className="h-8 w-8 text-amber-500" />
            Golden Vendors
          </h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Top performing vendors contributing to the top 10% of revenue.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" /> Overall Order Trend (Golden Tier)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="orders" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorOrders)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-amber-50/50 border-amber-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-5 w-5 text-amber-600" /> Churn Risk Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vendors.slice(vendors.length - 3).map((v) => (
                <div key={v.id} className="bg-white p-3 rounded-lg border border-amber-100 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-slate-800">{v.name}</h4>
                      <p className="text-xs text-slate-500">Orders dropped by 20% this month</p>
                    </div>
                    <Badge variant="destructive">High Risk</Badge>
                  </div>
                  <button className="mt-3 text-xs w-full py-1.5 border border-amber-200 text-amber-700 rounded hover:bg-amber-50 font-medium transition-colors">
                    Schedule Review
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <DataTable 
        columns={[
          { header: 'Vendor Name', accessor: 'name', cell: (row) => <span className="font-medium text-slate-900">{row.name}</span> },
          { header: 'Monthly Orders', accessor: 'monthlyOrders', cell: (row) => <span className="font-medium text-blue-600">{row.monthlyOrders} / mo</span> },
          { header: 'YTD Revenue', accessor: 'revenue', cell: (row) => <span className="font-medium text-emerald-600">₹{row.revenue.toLocaleString()}</span> },
          { 
            header: 'Loyalty Score', 
            accessor: 'id', 
            cell: () => (
              <div className="flex items-center gap-2">
                <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full" style={{ width: `${80 + Math.random() * 20}%` }}></div>
                </div>
                <span className="text-xs font-medium text-slate-600">High</span>
              </div>
            )
          },
          { header: 'Special Pricing', accessor: 'id', cell: () => <Badge variant="success">VIP Slab A</Badge> },
          { header: 'Assigned Rep', accessor: 'assignedRep', cell: (row) => <span className="text-slate-600">{row.assignedRep}</span> }
        ]}
        data={vendors}
        searchPlaceholder="Search Golden Vendors..."
      />
    </div>
  );
};

export default GoldenVendors;
