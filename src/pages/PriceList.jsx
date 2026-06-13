import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const PriceList = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_priceList') || '[]');
    setData(rawData);
  }, []);

  const columns = [ { header: 'Item Code', accessor: 'itemCode' }, { header: 'Item Name', accessor: 'itemName' }, { header: 'Base Price', accessor: 'basePrice' }, { header: 'Tax', accessor: 'tax' }, { header: 'Discount Tier', accessor: 'discountTier' } ];

  return (
    <DataTable 
      title="Price List"
      description="Manage your pricelist here."
      columns={columns}
      data={data}
    />
  );
};

export default PriceList;
