import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Search, LayoutGrid, List, Plus, MoreVertical } from 'lucide-react';
import DataTable from '../components/ui/DataTable';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [view, setView] = useState('list'); // 'list' or 'kanban'
  const [search, setSearch] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sms_leads') || '[]');
    setLeads(data);
  }, []);

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) || 
    l.company.toLowerCase().includes(search.toLowerCase())
  );

  const stages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 50) return 'warning';
    return 'destructive';
  };

  const getStageColor = (stage) => {
    switch (stage) {
      case 'New': return 'secondary';
      case 'Contacted': return 'default';
      case 'Qualified': return 'warning';
      case 'Proposal Sent': return 'default';
      case 'Negotiation': return 'warning';
      case 'Won': return 'success';
      case 'Lost': return 'destructive';
      default: return 'secondary';
    }
  };

  const columns = [
    { header: 'Lead Name', accessor: 'name', cell: (row) => <span className="font-medium text-slate-900">{row.name}</span> },
    { header: 'Company', accessor: 'company', cell: (row) => <span className="text-slate-600">{row.company}</span> },
    { header: 'Source', accessor: 'source', cell: (row) => <span className="text-slate-600">{row.source}</span> },
    { header: 'Score', accessor: 'score', cell: (row) => <Badge variant={getScoreColor(row.score)}>{row.score}</Badge> },
    { header: 'Stage', accessor: 'stage', cell: (row) => <Badge variant={getStageColor(row.stage)}>{row.stage}</Badge> },
    { header: 'Value', accessor: 'value', cell: (row) => <span className="font-medium text-slate-700">₹{row.value.toLocaleString()}</span> },
    { header: 'Assigned To', accessor: 'assignedRep', cell: (row) => <span className="text-slate-600">{row.assignedRep}</span> },
    {
      header: 'Actions',
      accessor: 'id',
      cell: () => (
        <button className="text-slate-400 hover:text-blue-600 p-1 rounded-md hover:bg-blue-50">
          <MoreVertical className="h-4 w-4" />
        </button>
      )
    }
  ];

  const toggleActions = (
    <div className="flex bg-slate-100 p-1 rounded-lg">
      <button 
        className={`p-1.5 rounded-md transition-colors ${view === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        onClick={() => setView('list')}
      >
        <List className="h-4 w-4" />
      </button>
      <button 
        className={`p-1.5 rounded-md transition-colors ${view === 'kanban' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        onClick={() => setView('kanban')}
      >
        <LayoutGrid className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {view === 'list' ? (
        <DataTable 
          title="Leads Management"
          description="Manage and track your potential customers."
          columns={columns}
          data={leads}
          onAdd={() => console.log('Add Lead')}
          addLabel="Add Lead"
          actions={toggleActions}
          searchPlaceholder="Search leads by name or company..."
        />
      ) : (
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Leads Management</h1>
              <p className="text-[hsl(var(--muted-foreground))] mt-1">Manage and track your potential customers.</p>
            </div>
            <div className="flex items-center gap-2">
              {toggleActions}
              <button className="btn-primary flex items-center gap-2">
                <Plus className="h-4 w-4" /> Add Lead
              </button>
            </div>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            {stages.map(stage => (
              <div key={stage} className="min-w-[300px] w-[300px] bg-slate-50 rounded-xl p-3 shrink-0 snap-start">
                <div className="flex items-center justify-between mb-3 px-1">
                  <h3 className="font-semibold text-slate-700">{stage}</h3>
                  <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                    {filteredLeads.filter(l => l.stage === stage).length}
                  </span>
                </div>
                <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
                  {filteredLeads.filter(l => l.stage === stage).slice(0, 15).map(lead => (
                    <div key={lead.id} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-sm text-slate-900">{lead.name}</h4>
                        <Badge variant={getScoreColor(lead.score)}>{lead.score}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 mb-3">{lead.company}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">₹{lead.value.toLocaleString()}</span>
                        <span className="text-slate-500 flex items-center gap-1">
                          <div className="h-4 w-4 rounded-full bg-blue-100 text-blue-600 flex justify-center items-center font-bold" style={{fontSize: '8px'}}>{lead.assignedRep.charAt(0)}</div>
                          {lead.assignedRep.split(' ')[0]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Leads;
