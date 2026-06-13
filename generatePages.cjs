const fs = require('fs');
const path = require('path');

const pages = [
  { name: 'Quotations', dataKey: 'quotations', columns: `[ { header: 'Quote No', accessor: 'id' }, { header: 'Client', accessor: 'clientName' }, { header: 'Amount', accessor: 'amount' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'PurchaseManagement', dataKey: 'purchases', columns: `[ { header: 'PO No', accessor: 'id' }, { header: 'Supplier', accessor: 'supplierName' }, { header: 'Quantity', accessor: 'quantity' }, { header: 'Amount', accessor: 'amount' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'Payments', dataKey: 'payments', columns: `[ { header: 'Invoice No', accessor: 'id' }, { header: 'Party', accessor: 'partyName' }, { header: 'Amount', accessor: 'amount' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'Expenses', dataKey: 'expenses', columns: `[ { header: 'Expense ID', accessor: 'id' }, { header: 'Category', accessor: 'category' }, { header: 'Amount', accessor: 'amount' }, { header: 'Paid To', accessor: 'paidTo' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'Tasks', dataKey: 'tasks', columns: `[ { header: 'Task ID', accessor: 'id' }, { header: 'Title', accessor: 'title' }, { header: 'Priority', accessor: 'priority' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'CompetitorAnalysis', dataKey: 'competitors', columns: `[ { header: 'ID', accessor: 'id' }, { header: 'Competitor Name', accessor: 'name' }, { header: 'Our Price', accessor: 'ourPrice' }, { header: 'Their Price', accessor: 'theirPrice' }, { header: 'Win Rate', accessor: 'winRate' } ]` },
  { name: 'CustomerFeedback', dataKey: 'feedback', columns: `[ { header: 'Ticket No', accessor: 'id' }, { header: 'Client', accessor: 'clientName' }, { header: 'Issue', accessor: 'issueType' }, { header: 'Priority', accessor: 'priority' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'Promotions', dataKey: 'promotions', columns: `[ { header: 'Promo ID', accessor: 'id' }, { header: 'Name', accessor: 'name' }, { header: 'Discount', accessor: 'discount' }, { header: 'Status', accessor: 'status' } ]` },
  { name: 'AuditLog', dataKey: 'auditLog', columns: `[ { header: 'Log ID', accessor: 'id' }, { header: 'Timestamp', accessor: 'timestamp' }, { header: 'User', accessor: 'user' }, { header: 'Module', accessor: 'module' }, { header: 'Action', accessor: 'action' } ]` },
  { name: 'PriceList', dataKey: 'priceList', columns: `[ { header: 'Item Code', accessor: 'itemCode' }, { header: 'Item Name', accessor: 'itemName' }, { header: 'Base Price', accessor: 'basePrice' }, { header: 'Tax', accessor: 'tax' }, { header: 'Discount Tier', accessor: 'discountTier' } ]` },
  { name: 'TerritoryManagement', dataKey: 'territories', columns: `[ { header: 'Region', accessor: 'region' }, { header: 'Sales Rep', accessor: 'salesRep' }, { header: 'Total Vendors', accessor: 'totalVendors' }, { header: 'Revenue', accessor: 'revenue' }, { header: 'Growth', accessor: 'growth' } ]` },
  { name: 'Documents', dataKey: 'documents', columns: `[ { header: 'Doc ID', accessor: 'id' }, { header: 'Name', accessor: 'name' }, { header: 'Category', accessor: 'category' }, { header: 'Uploaded By', accessor: 'uploadedBy' }, { header: 'Size', accessor: 'size' } ]` },
  { name: 'Notifications', dataKey: 'notifications', columns: `[ { header: 'Title', accessor: 'title' }, { header: 'Message', accessor: 'message' }, { header: 'Status', accessor: 'status' } ]` },
];

pages.forEach(page => {
  const content = `import React, { useState, useEffect } from 'react';
import DataTable from '../components/ui/DataTable';

const ${page.name} = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawData = JSON.parse(localStorage.getItem('sms_${page.dataKey}') || '[]');
    setData(rawData);
  }, []);

  const columns = ${page.columns};

  return (
    <DataTable 
      title="${page.name.replace(/([A-Z])/g, ' $1').trim()}"
      description="Manage your ${page.name.toLowerCase()} here."
      columns={columns}
      data={data}
    />
  );
};

export default ${page.name};
`;

  fs.writeFileSync(path.join(__dirname, 'src', 'pages', `${page.name}.jsx`), content);
});

console.log("Pages generated successfully.");
