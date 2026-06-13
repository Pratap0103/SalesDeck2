import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';
import { Badge } from '../components/ui/Badge';
import { ShoppingCart, Calendar, MoreVertical } from 'lucide-react';

const Orders = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_orders') || '[]');
    setData(rawData);
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered': return 'success';
      case 'Shipped': return 'default';
      case 'Processing': return 'warning';
      case 'Cancelled': return 'destructive';
      case 'Pending': return 'secondary';
      default: return 'outline';
    }
  };

  const columns = [
    { 
      header: 'Order No', 
      accessor: 'id',
      cell: (row) => (
        <div className="flex items-center gap-2 font-medium text-blue-600 cursor-pointer hover:underline">
          <ShoppingCart className="h-4 w-4" /> {row.id}
        </div>
      )
    },
    { 
      header: 'Date', 
      accessor: 'date',
      cell: (row) => (
        <div className="flex items-center gap-1 text-slate-600">
          <Calendar className="h-4 w-4 text-slate-400" />
          {new Date(row.date).toLocaleDateString()}
        </div>
      )
    },
    { 
      header: 'Client / Vendor', 
      accessor: 'clientName',
      cell: (row) => <span className="font-medium text-slate-900">{row.clientName}</span>
    },
    { 
      header: 'Amount', 
      accessor: 'amount',
      cell: (row) => <span className="font-medium text-slate-700">₹{row.amount.toLocaleString()}</span>
    },
    { 
      header: 'Status', 
      accessor: 'status',
      cell: (row) => <Badge variant={getStatusBadge(row.status)}>{row.status}</Badge>
    },
    { header: 'Sales Rep', accessor: 'rep' },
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
      title="Order Details"
      description="Manage and track all customer orders and their delivery status."
      columns={columns}
      data={data}
      onAdd={() => console.log("Create Order")}
      addLabel="Create Order"
      searchPlaceholder="Search by Order No or Client..."
    />
  );
};

export default Orders;
