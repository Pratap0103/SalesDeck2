import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Quotations = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_quotations') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Quote No', accessor: 'id' }, { header: 'Client', accessor: 'clientName' }, { header: 'Amount', accessor: 'amount' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Quotations"
      description="Manage your quotations here."
      columns={columns}
      data={data}
    />
  );
};

export default Quotations;
