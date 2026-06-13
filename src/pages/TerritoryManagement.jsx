import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const TerritoryManagement = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_territories') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Region', accessor: 'region' }, { header: 'Sales Rep', accessor: 'salesRep' }, { header: 'Total Vendors', accessor: 'totalVendors' }, { header: 'Revenue', accessor: 'revenue' }, { header: 'Growth', accessor: 'growth' } ];

  return (
    <DataTable 
      title="Territory Management"
      description="Manage your territorymanagement here."
      columns={columns}
      data={data}
    />
  );
};

export default TerritoryManagement;
