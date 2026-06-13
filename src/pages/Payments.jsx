import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Payments = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_payments') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Invoice No', accessor: 'id' }, { header: 'Party', accessor: 'partyName' }, { header: 'Amount', accessor: 'amount' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Payments"
      description="Manage your payments here."
      columns={columns}
      data={data}
    />
  );
};

export default Payments;
