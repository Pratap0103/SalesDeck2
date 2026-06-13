import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { 
  TrendingUp, Users, ShoppingBag, Target, ArrowUpRight, ArrowDownRight, 
  Activity, AlertTriangle, IndianRupee, PieChart, Award, FileText, ShoppingCart
} from 'lucide-react';
import { 
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart as RechartsPie, Pie, Cell, AreaChart, Area
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Simulated fetching and aggregation from dummy data in localStorage
    const loadData = () => {
      try {
        const orders = JSON.parse(localStorage.getItem('sms_orders') || '[]');
        const leads = JSON.parse(localStorage.getItem('sms_leads') || '[]');
        const clients = JSON.parse(localStorage.getItem('sms_clients') || '[]');
        const tasks = JSON.parse(localStorage.getItem('sms_tasks') || '[]');
        const team = JSON.parse(localStorage.getItem('sms_salesTeam') || '[]');

        const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
        const activeClients = clients.filter(c => c.status === 'Active').length;
        const wonLeads = leads.filter(l => l.stage === 'Won').length;
        const conversionRate = leads.length > 0 ? (wonLeads / leads.length) * 100 : 0;
        const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

        // Mock chart data
        const revenueData = [
          { name: 'Jan', revenue: 4000, target: 4500 },
          { name: 'Feb', revenue: 3000, target: 3500 },
          { name: 'Mar', revenue: 5500, target: 4000 },
          { name: 'Apr', revenue: 4500, target: 4500 },
          { name: 'May', revenue: 6000, target: 5000 },
          { name: 'Jun', revenue: 7500, target: 6000 },
        ];

        const orderStatusData = [
          { name: 'Delivered', value: orders.filter(o => o.status === 'Delivered').length },
          { name: 'Processing', value: orders.filter(o => o.status === 'Processing').length },
          { name: 'Pending', value: orders.filter(o => o.status === 'Pending').length },
          { name: 'Cancelled', value: orders.filter(o => o.status === 'Cancelled').length },
        ];

        setStats({
          totalRevenue,
          totalOrders: orders.length,
          totalLeads: leads.length,
          activeClients,
          conversionRate,
          avgOrderValue,
          pendingTasks: tasks.filter(t => t.status === 'Open').length,
          revenueData,
          orderStatusData,
          topReps: [...team].sort((a, b) => b.achieved - a.achieved).slice(0, 5),
          atRiskClients: clients.filter(c => c.status === 'At-Risk').slice(0, 5)
        });
      } catch (e) {
        console.error("Error loading dashboard data", e);
      }
    };

    loadData();
  }, []);

  if (!stats) return <div className="p-8 text-center"><div className="animate-spin h-8 w-8 border-b-2 border-blue-600 mx-auto"></div></div>;

  const KpiCard = ({ title, value, subtext, icon: Icon, trend, isCurrency }) => (
    <Card className="hover:-translate-y-1 transition-transform duration-300">
      <CardContent className="p-0">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{title}</p>
            <h3 className="text-2xl font-bold mt-1 text-[hsl(var(--foreground))]">
              {isCurrency && '₹'}
              {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
            </h3>
          </div>
          <div className="p-3 bg-blue-50 rounded-xl">
            <Icon className="h-5 w-5 text-blue-600" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          {trend > 0 ? (
            <ArrowUpRight className="h-4 w-4 text-emerald-500 mr-1" />
          ) : (
            <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
          )}
          <span className={trend > 0 ? 'text-emerald-500 font-medium' : 'text-red-500 font-medium'}>
            {Math.abs(trend)}%
          </span>
          <span className="text-[hsl(var(--muted-foreground))] ml-2">{subtext}</span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Dashboard Overview</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Here is the latest data for your sales performance.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">Export Report</button>
          <button className="btn-primary">Generate Forecast</button>
        </div>
      </div>

      {/* KPI Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Total Revenue" value={stats.totalRevenue} isCurrency trend={12.5} subtext="vs last month" icon={IndianRupee} />
        <KpiCard title="Total Orders" value={stats.totalOrders} trend={8.2} subtext="vs last month" icon={ShoppingBag} />
        <KpiCard title="Total Leads" value={stats.totalLeads} trend={-2.4} subtext="vs last month" icon={Users} />
        <KpiCard title="Conversion Rate" value={`${stats.conversionRate.toFixed(1)}%`} trend={4.1} subtext="vs last month" icon={Target} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue vs Target</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={stats.revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Actual Revenue" barSize={32} />
                  <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} name="Target Revenue" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height="80%">
                <RechartsPie>
                  <Pie
                    data={stats.orderStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {stats.orderStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                </RechartsPie>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-4 mt-2">
                {stats.orderStatusData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center text-xs text-slate-600">
                    <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                    {entry.name}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lists Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5 text-amber-500" /> Top Sales Reps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topReps.map((rep, idx) => (
                <div key={rep.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                      {rep.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{rep.name}</p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">{rep.region} Region</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">₹{Math.floor(rep.achieved).toLocaleString()}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{Math.round((rep.achieved/rep.target)*100)}% Target</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-red-500" /> At-Risk Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.atRiskClients.map((client) => (
                <div key={client.id} className="flex items-center justify-between p-3 rounded-lg border border-red-100 bg-red-50/50">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{client.name}</p>
                    <p className="text-xs text-slate-500">Rep: {client.assignedRep}</p>
                  </div>
                  <button className="text-xs bg-white border border-red-200 text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors">
                    Follow Up
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Activity className="h-5 w-5 text-blue-500" /> Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-700 hover:text-blue-700">
                <Users className="h-6 w-6 mb-2" />
                <span className="text-sm font-medium">Add Lead</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-700 hover:text-blue-700">
                <ShoppingCart className="h-6 w-6 mb-2" />
                <span className="text-sm font-medium">New Order</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-700 hover:text-blue-700">
                <FileText className="h-6 w-6 mb-2" />
                <span className="text-sm font-medium">Create Quote</span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-all text-slate-700 hover:text-blue-700 relative">
                <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500"></div>
                <AlertTriangle className="h-6 w-6 mb-2" />
                <span className="text-sm font-medium">Pending Tasks</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
