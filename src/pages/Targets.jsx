import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Target as TargetIcon, Plus, Filter, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const Targets = () => {
  const [targets, setTargets] = useState([
    { id: 'T1', type: 'Company', owner: 'Global', value: 10000000, achieved: 6500000, period: 'Q3 2026', status: 'On Track' },
    { id: 'T2', type: 'Region', owner: 'North', value: 3000000, achieved: 2800000, period: 'Q3 2026', status: 'Achieved' },
    { id: 'T3', type: 'Region', owner: 'South', value: 2500000, achieved: 1200000, period: 'Q3 2026', status: 'At Risk' },
    { id: 'T4', type: 'Product', owner: 'Electronics', value: 5000000, achieved: 3500000, period: 'Q3 2026', status: 'On Track' },
    { id: 'T5', type: 'Team', owner: 'Inside Sales', value: 2000000, achieved: 1900000, period: 'Q3 2026', status: 'Achieved' },
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'On Track': return <TrendingUp className="h-4 w-4 text-blue-500" />;
      case 'Achieved': return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      case 'At Risk': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track': return 'text-blue-600 bg-blue-50';
      case 'Achieved': return 'text-emerald-600 bg-emerald-50';
      case 'At Risk': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Targets & Goals</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Set and monitor targets across company, regions, and individuals.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <Filter className="h-4 w-4" /> Filter
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="h-4 w-4" /> Set Target
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {targets.map(target => {
          const percent = Math.min(100, (target.achieved / target.value) * 100);
          return (
            <Card key={target.id} className="hover:-translate-y-1 transition-transform">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${getStatusColor(target.status)}`}>
                          <TargetIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{target.owner} Target</h3>
                          <p className="text-sm text-slate-500">{target.type} Level • {target.period}</p>
                        </div>
                      </div>
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(target.status)}`}>
                        {getStatusIcon(target.status)}
                        {target.status}
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Progress</span>
                        <span className="font-bold">{percent.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-1000 ${
                            target.status === 'Achieved' ? 'bg-emerald-500' : 
                            target.status === 'At Risk' ? 'bg-red-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-slate-500 mt-2">
                        <span>₹{target.achieved.toLocaleString()} achieved</span>
                        <span>₹{target.value.toLocaleString()} target</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Targets;
