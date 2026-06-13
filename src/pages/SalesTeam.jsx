import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Search, Trophy, Map, Users, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SalesTeam = () => {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sms_salesTeam') || '[]');
    setTeam([...data].sort((a, b) => b.achieved - a.achieved));
  }, []);

  const chartData = team.map(rep => ({
    name: rep.name.split(' ')[1] || rep.name,
    achieved: rep.achieved,
    target: rep.target
  })).slice(0, 10); // Top 10 for chart

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Sales Team Performance</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Track targets, achievements, and leaderboards.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-500" /> Target vs Achievement (Top 10)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(v) => `₹${v/1000}k`} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="achieved" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Achieved Revenue" barSize={20} />
                  <Bar dataKey="target" fill="#94a3b8" radius={[4, 4, 0, 0]} name="Target" barSize={20} opacity={0.5} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0 shadow-lg shadow-blue-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Trophy className="h-6 w-6 text-yellow-300" /> Leaderboard MVP
            </CardTitle>
          </CardHeader>
          <CardContent>
            {team.length > 0 && (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="h-24 w-24 rounded-full bg-white/20 flex items-center justify-center text-4xl font-bold mb-4 shadow-inner">
                  {team[0].name.charAt(0)}
                </div>
                <h3 className="text-2xl font-bold">{team[0].name}</h3>
                <p className="text-blue-100">{team[0].region} Region</p>
                <div className="mt-6 w-full bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Target Achieved</span>
                    <span className="font-bold">{Math.round((team[0].achieved / team[0].target) * 100)}%</span>
                  </div>
                  <div className="w-full bg-black/20 rounded-full h-2">
                    <div className="bg-yellow-300 h-2 rounded-full" style={{ width: `${Math.min(100, (team[0].achieved / team[0].target) * 100)}%` }}></div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 font-medium">Rank</th>
                  <th className="px-6 py-4 font-medium">Sales Person</th>
                  <th className="px-6 py-4 font-medium">Region / Territory</th>
                  <th className="px-6 py-4 font-medium">Clients</th>
                  <th className="px-6 py-4 font-medium">Target</th>
                  <th className="px-6 py-4 font-medium">Achieved</th>
                  <th className="px-6 py-4 font-medium">Achievement %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {team.map((rep, index) => (
                  <tr key={rep.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-400">
                      {index === 0 ? <Trophy className="h-5 w-5 text-amber-500" /> : 
                       index === 1 ? <Trophy className="h-5 w-5 text-slate-400" /> : 
                       index === 2 ? <Trophy className="h-5 w-5 text-amber-700" /> : `#${index + 1}`}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                        {rep.name.charAt(0)}
                      </div>
                      {rep.name}
                    </td>
                    <td className="px-6 py-4 text-slate-600 flex items-center gap-1">
                      <Map className="h-3 w-3 text-slate-400" /> {rep.region}
                    </td>
                    <td className="px-6 py-4 text-slate-600 flex items-center gap-1">
                      <Users className="h-3 w-3 text-slate-400" /> {rep.totalClients}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-500">₹{rep.target.toLocaleString()}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">₹{rep.achieved.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${rep.achieved >= rep.target ? 'text-emerald-500' : 'text-amber-500'}`}>
                          {Math.round((rep.achieved / rep.target) * 100)}%
                        </span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full ${rep.achieved >= rep.target ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${Math.min(100, (rep.achieved / rep.target) * 100)}%` }}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalesTeam;
