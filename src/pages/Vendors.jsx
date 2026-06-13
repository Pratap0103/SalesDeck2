import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { Briefcase, MoreVertical, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Vendors = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_vendors') || '[]');
    setData(rawData);
  }, []);

  const columns = [
    { 
      header: 'Vendor Name', 
      accessor: 'name',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
            <Briefcase className="h-4 w-4" />
          </div>
          <div className="font-medium text-slate-900">{row.name}</div>
        </div>
      )
    },
    { header: 'State', accessor: 'state' },
    { 
      header: 'Tier', 
      accessor: 'tier',
      cell: (row) => (
        <Badge variant={
          row.tier === 'Gold' ? 'warning' : 
          row.tier === 'Silver' ? 'secondary' : 'outline'
        }>
          {row.tier}
        </Badge>
      )
    },
    { 
      header: 'Total Orders', 
      accessor: 'totalOrders',
      cell: (row) => <span className="font-medium text-slate-700">{row.totalOrders}</span>
    },
    { 
      header: 'Total Revenue', 
      accessor: 'revenue',
      cell: (row) => <span className="font-medium text-slate-700">₹{row.revenue.toLocaleString()}</span>
    },
    { header: 'Assigned Rep', accessor: 'assignedRep' },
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

  const actions = (
    <button 
      onClick={() => navigate('/golden-vendors')}
      className="btn-secondary flex items-center gap-2 text-amber-600 hover:text-amber-700 hover:bg-amber-50 border-amber-200"
    >
      <TrendingUp className="h-4 w-4" /> View Golden Vendors
    </button>
  );

  return (
    <DataTable 
      title="Vendors List"
      description="Directory of all registered vendors and suppliers."
      columns={columns}
      data={data}
      onAdd={() => console.log("Add Vendor")}
      addLabel="Add Vendor"
      actions={actions}
    />
  );
};

export default Vendors;
