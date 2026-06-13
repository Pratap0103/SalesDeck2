import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const Tasks = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_tasks') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Task ID', accessor: 'id' }, { header: 'Title', accessor: 'title' }, { header: 'Priority', accessor: 'priority' }, { header: 'Status', accessor: 'status' } ];

  return (
    <DataTable 
      title="Tasks"
      description="Manage your tasks here."
      columns={columns}
      data={data}
    />
  );
};

export default Tasks;
