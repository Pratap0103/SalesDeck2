import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const PurchaseManagement = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_purchases') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'PO No', accessor: 'id' }, { header: 'Supplier', accessor: 'supplierName' }, { header: 'Quantity', accessor: 'quantity' }, { header: 'Amount', accessor: 'amount' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Purchase Management"
      description="Manage your purchasemanagement here."
      columns={columns}
      data={data}
    />
  );
};

export default PurchaseManagement;
