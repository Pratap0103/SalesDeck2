export const generateDummyData = () => {
  const data = {
    leads: [],
    orders: [],
    clients: [],
    vendors: [],
    inventory: [],
    tasks: [],
    salesTeam: [],
    quotations: [],
    purchases: [],
    payments: [],
    expenses: [],
    competitors: [],
    feedback: [],
    promotions: [],
    priceList: [],
    territories: [],
    commissions: [],
    auditLog: [],
    documents: [],
    notifications: [],
  };

  const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const leadStages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];
  const sources = ['Referral', 'Website', 'Cold Call', 'Exhibition', 'Social'];
  
  // 1. Sales Team (10 people)
  const regions = ['North', 'South', 'East', 'West', 'Central'];
  for (let i = 1; i <= 10; i++) {
    data.salesTeam.push({
      id: `ST-${i}`,
      name: `Sales Rep ${i}`,
      region: regions[Math.floor(Math.random() * regions.length)],
      target: 1000000 + Math.random() * 500000,
      achieved: 500000 + Math.random() * 800000,
      totalClients: Math.floor(Math.random() * 50) + 10,
    });
  }

  // 2. Clients (50)
  for (let i = 1; i <= 50; i++) {
    const rep = data.salesTeam[Math.floor(Math.random() * data.salesTeam.length)];
    data.clients.push({
      id: `CL-${i}`,
      name: `Client Company ${i}`,
      type: Math.random() > 0.5 ? 'Distributor' : 'Retailer',
      contact: `contact${i}@client.com`,
      region: rep.region,
      assignedRep: rep.name,
      lifetimeValue: Math.floor(Math.random() * 5000000),
      status: Math.random() > 0.1 ? 'Active' : 'At-Risk'
    });
  }

  // 3. Vendors (50)
  for (let i = 1; i <= 50; i++) {
    const rep = data.salesTeam[Math.floor(Math.random() * data.salesTeam.length)];
    const monthlyOrders = Math.floor(Math.random() * 10);
    data.vendors.push({
      id: `VN-${i}`,
      name: `Vendor ${i} Pvt Ltd`,
      state: regions[Math.floor(Math.random() * regions.length)],
      totalOrders: monthlyOrders * 12,
      assignedRep: rep.name,
      monthlyOrders: monthlyOrders,
      tier: monthlyOrders > 5 ? 'Gold' : monthlyOrders > 2 ? 'Silver' : 'Bronze',
      revenue: monthlyOrders * 50000 * 12,
      isGolden: monthlyOrders > 5
    });
  }

  // 4. Inventory (100)
  const categories = ['Electronics', 'Raw Material', 'Packaging', 'Office Supplies', 'Machinery'];
  for (let i = 1; i <= 100; i++) {
    const qty = Math.floor(Math.random() * 1000);
    const reorder = 100;
    data.inventory.push({
      id: `ITM-${i}`,
      name: `Product Item ${i}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      quantity: qty,
      reorderLevel: reorder,
      price: Math.floor(Math.random() * 5000) + 100,
      status: qty === 0 ? 'Out of Stock' : qty < reorder ? 'Low Stock' : 'In Stock'
    });
  }

  // 5. Leads (100)
  for (let i = 1; i <= 100; i++) {
    const rep = data.salesTeam[Math.floor(Math.random() * data.salesTeam.length)];
    data.leads.push({
      id: `LD-${i}`,
      name: `Lead Contact ${i}`,
      company: `Prospect Corp ${i}`,
      source: sources[Math.floor(Math.random() * sources.length)],
      score: Math.floor(Math.random() * 100),
      stage: leadStages[Math.floor(Math.random() * leadStages.length)],
      value: Math.floor(Math.random() * 500000),
      assignedRep: rep.name,
      date: new Date(Date.now() - Math.random() * 10000000000).toISOString()
    });
  }

  // 6. Orders (100)
  for (let i = 1; i <= 100; i++) {
    const client = data.clients[Math.floor(Math.random() * data.clients.length)];
    data.orders.push({
      id: `ORD-${i}`,
      clientName: client.name,
      amount: Math.floor(Math.random() * 200000) + 5000,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      date: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
      rep: client.assignedRep
    });
  }

  // 7. Tasks (100)
  for (let i = 1; i <= 100; i++) {
    data.tasks.push({
      id: `TSK-${i}`,
      title: `Follow up task ${i}`,
      priority: Math.random() > 0.8 ? 'High' : Math.random() > 0.4 ? 'Medium' : 'Low',
      status: Math.random() > 0.5 ? 'Open' : 'Completed',
      dueDate: new Date(Date.now() + (Math.random() - 0.5) * 1000000000).toISOString()
    });
  }

  // 8. New Modules (Quotations, Purchases, etc.)
  for (let i = 1; i <= 30; i++) {
    const client = data.clients[Math.floor(Math.random() * data.clients.length)];
    const vendor = data.vendors[Math.floor(Math.random() * data.vendors.length)];
    const rep = data.salesTeam[Math.floor(Math.random() * data.salesTeam.length)];
    
    data.quotations.push({
      id: `QT-${i}`,
      clientName: client.name,
      amount: Math.floor(Math.random() * 500000) + 10000,
      status: ['Draft', 'Sent', 'Accepted', 'Rejected'][Math.floor(Math.random() * 4)],
      date: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
    });

    data.purchases.push({
      id: `PO-${i}`,
      supplierName: vendor.name,
      itemCode: `ITM-${Math.floor(Math.random() * 100)}`,
      quantity: Math.floor(Math.random() * 500),
      amount: Math.floor(Math.random() * 200000) + 5000,
      status: ['Pending', 'Received', 'Partial', 'Cancelled'][Math.floor(Math.random() * 4)],
      date: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
    });

    data.payments.push({
      id: `INV-${i}`,
      partyName: Math.random() > 0.5 ? client.name : vendor.name,
      amount: Math.floor(Math.random() * 100000) + 1000,
      dueDate: new Date(Date.now() + (Math.random() - 0.5) * 5000000000).toISOString(),
      status: ['Paid', 'Partial', 'Overdue'][Math.floor(Math.random() * 3)],
    });

    data.expenses.push({
      id: `EXP-${i}`,
      category: ['Travel', 'Marketing', 'Logistics', 'Office'][Math.floor(Math.random() * 4)],
      amount: Math.floor(Math.random() * 50000) + 500,
      paidTo: `Vendor ${i} Services`,
      status: ['Approved', 'Pending', 'Rejected'][Math.floor(Math.random() * 3)],
      date: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
    });

    data.competitors.push({
      id: `CMP-${i}`,
      name: `Competitor ${i} Corp`,
      category: categories[Math.floor(Math.random() * categories.length)],
      ourPrice: Math.floor(Math.random() * 5000) + 100,
      theirPrice: Math.floor(Math.random() * 5000) + 80,
      winRate: Math.floor(Math.random() * 100) + '%',
    });

    data.feedback.push({
      id: `TKT-${i}`,
      clientName: client.name,
      issueType: ['Quality', 'Delivery', 'Billing', 'Service'][Math.floor(Math.random() * 4)],
      priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
      status: ['Open', 'Resolved', 'Escalated'][Math.floor(Math.random() * 3)],
    });

    data.promotions.push({
      id: `PROMO-${i}`,
      name: `Festival Offer ${i}`,
      discount: `${Math.floor(Math.random() * 30)}%`,
      status: ['Active', 'Expired', 'Scheduled'][Math.floor(Math.random() * 3)],
      endDate: new Date(Date.now() + Math.random() * 5000000000).toISOString(),
    });
    
    data.commissions.push({
      id: `COM-${i}`,
      repName: rep.name,
      period: 'Q3 2026',
      sales: Math.floor(Math.random() * 5000000),
      earned: Math.floor(Math.random() * 500000),
      status: ['Pending', 'Paid'][Math.floor(Math.random() * 2)],
    });

    data.auditLog.push({
      id: `LOG-${i}`,
      timestamp: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
      user: `Admin User`,
      module: ['Orders', 'Leads', 'Inventory', 'Clients'][Math.floor(Math.random() * 4)],
      action: ['Created', 'Updated', 'Deleted'][Math.floor(Math.random() * 3)],
    });

    data.priceList.push({
      id: `PRC-${i}`,
      itemCode: `ITM-${Math.floor(Math.random() * 100)}`,
      itemName: `Product Item ${i}`,
      basePrice: Math.floor(Math.random() * 5000) + 100,
      tax: '18%',
      discountTier: ['Gold', 'Silver', 'Bronze', 'None'][Math.floor(Math.random() * 4)]
    });

    data.territories.push({
      id: `TER-${i}`,
      region: ['North', 'South', 'East', 'West', 'Central'][Math.floor(Math.random() * 5)],
      salesRep: rep.name,
      totalVendors: Math.floor(Math.random() * 50) + 10,
      revenue: Math.floor(Math.random() * 5000000),
      growth: `+${Math.floor(Math.random() * 20)}%`
    });

    data.documents.push({
      id: `DOC-${i}`,
      name: `Contract_Agreement_2026_${i}.pdf`,
      category: ['Contracts', 'Invoices', 'GST', 'Quotations'][Math.floor(Math.random() * 4)],
      uploadedBy: rep.name,
      date: new Date(Date.now() - Math.random() * 5000000000).toISOString(),
      size: `${Math.floor(Math.random() * 5) + 1} MB`
    });

    data.notifications.push({
      id: `NOTIF-${i}`,
      title: ['Low Stock Alert', 'Follow-up Reminder', 'Target Reached', 'Payment Overdue'][Math.floor(Math.random() * 4)],
      message: `Action required for related item #${i}`,
      date: new Date(Date.now() - Math.random() * 100000000).toISOString(),
      status: ['Unread', 'Read'][Math.floor(Math.random() * 2)]
    });
  }

  return data;
};

export const initializeStorage = () => {
  if (!localStorage.getItem('sms_initialized_v2')) {
    try {
      // Clear existing old keys just in case it's filled
      localStorage.clear();

      const data = generateDummyData();
      Object.keys(data).forEach(key => {
        localStorage.setItem(`sms_${key}`, JSON.stringify(data[key]));
      });
      localStorage.setItem('sms_initialized_v2', 'true');
    } catch (e) {
      console.error("Storage quota exceeded or error writing to localStorage", e);
    }
  }
};
