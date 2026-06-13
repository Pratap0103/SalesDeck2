import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const AuditLog = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_auditLog') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Log ID', accessor: 'id' }, { header: 'Timestamp', accessor: 'timestamp' }, { header: 'User', accessor: 'user' }, { header: 'Module', accessor: 'module' }, { header: 'Action', accessor: 'action' } ];

  return (
    <DataTable 
      title="Audit Log"
      description="Manage your auditlog here."
      columns={columns}
      data={data}
    />
  );
};

export default AuditLog;
