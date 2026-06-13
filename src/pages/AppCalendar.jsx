import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock, MapPin, Video } from 'lucide-react';

const AppCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // June 2026 to match data

  // Mock events based on the requested categories
  const events = [
    { id: 1, title: 'Follow-up with TechNova', date: 5, type: 'followup', time: '10:00 AM' },
    { id: 2, title: 'Q3 Target Review', date: 10, type: 'target', time: '02:00 PM' },
    { id: 3, title: 'Delivery: Server Racks', date: 15, type: 'delivery', time: '11:30 AM' },
    { id: 4, title: 'Client Pitch (GlobalCorp)', date: 18, type: 'meeting', time: '04:00 PM' },
    { id: 5, title: 'Payment Due (Vendor ABC)', date: 22, type: 'payment', time: 'EOD' },
    { id: 6, title: 'Team Standup', date: 25, type: 'meeting', time: '09:00 AM' },
    { id: 7, title: 'Contract Renewal', date: 28, type: 'followup', time: '11:00 AM' },
  ];

  const daysInMonth = 30; // June has 30 days
  const firstDayOfMonth = 1; // June 1, 2026 is a Monday (1)
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const getEventTypeStyle = (type) => {
    switch(type) {
      case 'followup': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'delivery': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'meeting': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'payment': return 'bg-red-100 text-red-700 border-red-200';
      case 'target': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">Schedule & Calendar</h1>
          <p className="text-[hsl(var(--muted-foreground))] mt-1">Unified view of your meetings, follow-ups, and deadlines.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary">Today</button>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-md">
            <button className="px-3 py-1 bg-white rounded shadow-sm text-sm font-medium text-slate-800">Month</button>
            <button className="px-3 py-1 text-sm font-medium text-slate-500 hover:text-slate-800">Week</button>
            <button className="px-3 py-1 text-sm font-medium text-slate-500 hover:text-slate-800">Day</button>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="h-4 w-4" /> New Event
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar / Mini Calendar */}
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-sm text-slate-500 uppercase tracking-wider">Event Categories</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                <span className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div> Follow-ups
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-purple-600 focus:ring-purple-500" />
                <span className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div> Meetings
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-amber-500 focus:ring-amber-500" />
                <span className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div> Deliveries
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-red-500 focus:ring-red-500" />
                <span className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div> Payments
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-500" />
                <span className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Targets
                </span>
              </label>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3 border-b border-slate-100">
              <CardTitle className="text-sm text-slate-500 uppercase tracking-wider">Upcoming</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {events.slice(0, 4).map(event => (
                  <div key={event.id} className="p-4 hover:bg-slate-50 transition-colors">
                    <h4 className="font-medium text-slate-800 text-sm mb-1">{event.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><CalendarIcon className="h-3 w-3" /> Jun {event.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {event.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Calendar Grid */}
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row justify-between items-center border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800">June 2026</h2>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50">
              {weekDays.map(day => (
                <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 auto-rows-[120px]">
              {blanks.map(blank => (
                <div key={`blank-${blank}`} className="border-b border-r border-slate-100 bg-slate-50/50"></div>
              ))}
              
              {days.map(day => {
                const dayEvents = events.filter(e => e.date === day);
                const isToday = day === 18; // Mock "today"
                
                return (
                  <div key={day} className={`border-b border-r border-slate-100 p-2 transition-colors hover:bg-slate-50 ${isToday ? 'bg-blue-50/30' : ''}`}>
                    <div className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-700'}`}>
                      {day}
                    </div>
                    
                    <div className="space-y-1">
                      {dayEvents.map(event => (
                        <div 
                          key={event.id} 
                          className={`text-[10px] px-1.5 py-1 rounded truncate border cursor-pointer hover:opacity-80 transition-opacity ${getEventTypeStyle(event.type)}`}
                          title={`${event.time} - ${event.title}`}
                        >
                          {event.time.split(' ')[0]} {event.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AppCalendar;
