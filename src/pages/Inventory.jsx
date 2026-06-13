import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Package, ArrowDownToLine, ArrowUpToLine, AlertCircle, Plus } from 'lucide-react';
import DataTable from '../components/ui/DataTable';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sms_inventory') || '[]');
    setInventory(data);
  }, []);

  const filteredInventory = inventory.filter(i => 
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase()) ||
    i.id.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Stock': return 'success';
      case 'Low Stock': return 'warning';
      case 'Out of Stock': return 'destructive';
      default: return 'secondary';
    }
  };

  const stats = {
    totalValue: inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    lowStockItems: inventory.filter(i => i.status === 'Low Stock' || i.status === 'Out of Stock').length,
    totalCategories: [...new Set(inventory.map(i => i.category))].length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Inventory Management</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Track stock levels, reorder alerts, and valuation.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2">
            <ArrowDownToLine className="h-4 w-4" /> Export
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="h-4 w-4" /> Add Item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Total Inventory Value</p>
              <h3 className="text-2xl font-bold text-[hsl(var(--foreground))]">₹{stats.totalValue.toLocaleString()}</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Low / Out of Stock</p>
              <h3 className="text-2xl font-bold text-[hsl(var(--foreground))]">{stats.lowStockItems} Items</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <ArrowUpToLine className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Categories</p>
              <h3 className="text-2xl font-bold text-[hsl(var(--foreground))]">{stats.totalCategories} Active</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <DataTable 
        columns={[
          { header: 'Item Code', accessor: 'id', cell: (row) => <span className="font-medium text-slate-600">{row.id}</span> },
          { header: 'Item Name', accessor: 'name', cell: (row) => <span className="font-medium text-slate-900">{row.name}</span> },
          { header: 'Category', accessor: 'category', cell: (row) => <Badge variant="outline">{row.category}</Badge> },
          { 
            header: 'Stock Level', 
            accessor: 'quantity', 
            cell: (row) => (
              <div className="flex flex-col">
                <span className="font-medium text-slate-700">{row.quantity} Qty</span>
                <span className="text-xs text-slate-400">Reorder: {row.reorderLevel}</span>
              </div>
            )
          },
          { header: 'Status', accessor: 'status', cell: (row) => <Badge variant={getStatusBadge(row.status)}>{row.status}</Badge> },
          { header: 'Unit Price', accessor: 'price', cell: (row) => <span className="font-medium text-slate-700">₹{row.price.toLocaleString()}</span> },
          { header: 'Total Value', accessor: 'id', cell: (row) => <span className="font-medium text-slate-700">₹{(row.price * row.quantity).toLocaleString()}</span> },
        ]}
        data={inventory}
        searchPlaceholder="Search by code, name, or category..."
      />
    </div>
  );
};

export default Inventory;
