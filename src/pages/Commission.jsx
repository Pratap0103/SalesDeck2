import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Commission = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_commissions') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'ID', accessor: 'id' }, { header: 'Sales Rep', accessor: 'repName' }, { header: 'Period', accessor: 'period' }, { header: 'Sales', accessor: 'sales' }, { header: 'Earned', accessor: 'earned' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Commission"
      description="Manage your commission here."
      columns={columns}
      data={data}
    />
  );
};

export default Commission;
