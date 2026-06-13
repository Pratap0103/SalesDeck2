import React from 'react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { 
  LayoutDashboard, Users, UserCheck, Search, ShoppingCart, 
  Package, Award, Target, FileText, Settings, Bell, MessageSquare, 
  FileSpreadsheet, FileBox, IndianRupee, CreditCard, Banknote, CalendarCheck, 
  CalendarDays, TrendingUp, ShieldAlert, HeartHandshake, Percent, Tags, Map, 
  Coins, History, HelpCircle, Briefcase, ChevronRight 
} from 'lucide-react';

const navGroups = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', path: '/', icon: LayoutDashboard },
      { name: 'Reports', path: '/reports', icon: FileSpreadsheet },
      { name: 'Targets', path: '/targets', icon: Target },
      { name: 'Sales Pipeline', path: '/pipeline', icon: TrendingUp },
    ]
  },
  {
    title: 'CRM & Leads',
    items: [
      { name: 'Leads Details', path: '/leads', icon: Users },
      { name: 'Customers & Clients', path: '/clients', icon: UserCheck },
      { name: 'Customer Feedback', path: '/feedback', icon: HeartHandshake },
      { name: 'Competitor Analysis', path: '/competitors', icon: ShieldAlert },
    ]
  },
  {
    title: 'Sales & Orders',
    items: [
      { name: 'Quotations', path: '/quotations', icon: FileText },
      { name: 'Order Details', path: '/orders', icon: ShoppingCart },
      { name: 'Payments & Receivables', path: '/payments', icon: IndianRupee },
      { name: 'Promotions', path: '/promotions', icon: Percent },
    ]
  },
  {
    title: 'Supply Chain',
    items: [
      { name: 'Inventory', path: '/inventory', icon: Package },
      { name: 'Vendors List', path: '/vendors', icon: Briefcase },
      { name: 'Golden Vendors', path: '/golden-vendors', icon: Award },
      { name: 'Purchase Management', path: '/purchases', icon: FileBox },
      { name: 'Rate Master', path: '/rates', icon: Tags },
    ]
  },
  {
    title: 'Team & Operations',
    items: [
      { name: 'Sales Team', path: '/team', icon: Search },
      { name: 'Territory Management', path: '/territory', icon: Map },
      { name: 'Commissions', path: '/commissions', icon: Coins },
      { name: 'Expenses', path: '/expenses', icon: CreditCard },
      { name: 'Tasks & Activities', path: '/tasks', icon: CalendarCheck },
      { name: 'Calendar', path: '/calendar', icon: CalendarDays },
    ]
  },
  {
    title: 'System & Utilities',
    items: [
      { name: 'AI Chat Bot', path: '/ai-chat', icon: MessageSquare },
      { name: 'Documents', path: '/documents', icon: FileText },
      { name: 'Notifications', path: '/notifications', icon: Bell },
      { name: 'Settings', path: '/settings', icon: Settings },
      { name: 'Help & Support', path: '/help', icon: HelpCircle },
    ]
  }
];

const Sidebar = () => {
  const { sidebarOpen } = useStore();

  return (
    <aside 
      className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] transition-all duration-300 ease-in-out flex flex-col h-screen sticky top-0 z-40 overflow-hidden shadow-sm`}
    >
      <div className="h-16 flex items-center justify-center border-b border-[hsl(var(--border))] shrink-0 bg-blue-600/5">
        {sidebarOpen ? (
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Sales Deck
          </h1>
        ) : (
          <span className="text-2xl font-black text-blue-600">S</span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide py-4 px-3 space-y-6">
        {navGroups.map((group, idx) => (
          <div key={idx} className="flex flex-col">
            {sidebarOpen && (
              <span className="text-[13px] font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-2 ml-2">
                {group.title}
              </span>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700 font-medium' 
                        : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] hover:text-blue-600'
                    }`
                  }
                  title={!sidebarOpen ? item.name : undefined}
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className={`h-[22px] w-[22px] shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-500 group-hover:text-blue-500'}`} />
                      {sidebarOpen && (
                        <span className="flex-1 truncate text-[15px]">
                          {item.name}
                        </span>
                      )}
                      {sidebarOpen && isActive && (
                        <ChevronRight className="h-4 w-4 text-blue-500 shrink-0" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;