import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { Mail, MapPin, MoreVertical } from 'lucide-react';

const Clients = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_clients') || '[]');
    setData(rawData);
  }, []);

  const columns = [
    { 
      header: 'Client Info', 
      accessor: 'name',
      cell: (row) => (
        <div>
          <div className="font-medium text-slate-900">{row.name}</div>
          <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
            <Mail className="h-3 w-3" /> {row.contact}
          </div>
        </div>
      )
    },
    { 
      header: 'Type', 
      accessor: 'type',
      cell: (row) => <Badge variant="outline">{row.type}</Badge>
    },
    { 
      header: 'Region', 
      accessor: 'region',
      cell: (row) => (
        <div className="flex items-center gap-1 text-slate-600">
          <MapPin className="h-4 w-4 text-slate-400" /> {row.region}
        </div>
      )
    },
    { 
      header: 'LTV', 
      accessor: 'lifetimeValue',
      cell: (row) => <span className="font-medium text-slate-700">₹{row.lifetimeValue.toLocaleString()}</span>
    },
    { 
      header: 'Status', 
      accessor: 'status',
      cell: (row) => (
        <Badge variant={row.status === 'Active' ? 'success' : 'destructive'}>
          {row.status}
        </Badge>
      )
    },
    { 
      header: 'Assigned Rep', 
      accessor: 'assignedRep',
      cell: (row) => (
        <div className="flex items-center gap-2 text-slate-600">
          <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
            {row.assignedRep.charAt(0)}
          </div>
          {row.assignedRep}
        </div>
      )
    },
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

  return (
    <DataTable 
      title="Clients Master"
      description="Manage your B2B customers, distributors, and direct clients."
      columns={columns}
      data={data}
      onAdd={() => console.log("Add client")}
      addLabel="Add Client"
    />
  );
};

export default Clients;
