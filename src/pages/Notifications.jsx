import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Notifications = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_notifications') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Title', accessor: 'title' }, { header: 'Message', accessor: 'message' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Notifications"
      description="Manage your notifications here."
      columns={columns}
      data={data}
    />
  );
};

export default Notifications;
