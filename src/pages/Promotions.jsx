import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Promotions = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_promotions') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Promo ID', accessor: 'id' }, { header: 'Name', accessor: 'name' }, { header: 'Discount', accessor: 'discount' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Promotions"
      description="Manage your promotions here."
      columns={columns}
      data={data}
    />
  );
};

export default Promotions;
