import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Expenses = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_expenses') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Expense ID', accessor: 'id' }, { header: 'Category', accessor: 'category' }, { header: 'Amount', accessor: 'amount' }, { header: 'Paid To', accessor: 'paidTo' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Expenses"
      description="Manage your expenses here."
      columns={columns}
      data={data}
    />
  );
};

export default Expenses;
