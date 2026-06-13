import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const CompetitorAnalysis = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_competitors') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'ID', accessor: 'id' }, { header: 'Competitor Name', accessor: 'name' }, { header: 'Our Price', accessor: 'ourPrice' }, { header: 'Their Price', accessor: 'theirPrice' }, { header: 'Win Rate', accessor: 'winRate' } ];

  return (
    <DataTable 
      title="Competitor Analysis"
      description="Manage your competitoranalysis here."
      columns={columns}
      data={data}
    />
  );
};

export default CompetitorAnalysis;
