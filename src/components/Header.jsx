import React from 'react';
import { useStore } from '../store/useStore';
import { Search, Bell, Menu, Sun, Moon, LogOut } from 'lucide-react';

const Header = () => {
  const { toggleSidebar, theme, toggleTheme, user, logout } = useStore();

  return (
    <header className="h-16 bg-[hsl(var(--card))] border-b border-[hsl(var(--border))] sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors text-[hsl(var(--muted-foreground))]"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar */}
        <div className="hidden md:flex items-center relative w-64 lg:w-96">
          <Search className="h-4 w-4 absolute left-3 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search leads, orders, clients..." 
            className="input-field pl-9 h-9 w-full bg-slate-50 focus:bg-white transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-[hsl(var(--muted))] transition-colors text-slate-500"
          title="Toggle Theme"
        >
          {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-full hover:bg-[hsl(var(--muted))] transition-colors relative text-slate-500">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-[hsl(var(--card))]"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 ml-2 border-l border-[hsl(var(--border))] pl-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-semibold leading-none">{user.name}</span>
            <span className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{user.role}</span>
          </div>
          <div className="h-9 w-9 rounded-full bg-blue-100 overflow-hidden border border-blue-200">
            <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
          </div>
          <button 
            onClick={logout}
            className="p-2 ml-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
            title="Log Out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;