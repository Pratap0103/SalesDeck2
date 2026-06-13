import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const CustomerFeedback = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_feedback') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Ticket No', accessor: 'id' }, { header: 'Client', accessor: 'clientName' }, { header: 'Issue', accessor: 'issueType' }, { header: 'Priority', accessor: 'priority' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Customer Feedback"
      description="Manage your customerfeedback here."
      columns={columns}
      data={data}
    />
  );
};

export default CustomerFeedback;
