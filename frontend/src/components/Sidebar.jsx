import React from 'react';
import { LayoutDashboard, BedDouble, CalendarCheck, Users, Cpu, Layers } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'rooms', label: 'Rooms & Status', icon: BedDouble },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'guests', label: 'Guest Registry', icon: Users },
  { id: 'smart', label: 'Smart Controls', icon: Cpu }
];

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 glass-panel border-r border-white/5 flex flex-col h-full z-20 shrink-0">
      {/* Brand Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/5">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
              AURA<span className="text-indigo-400">SMART</span>
            </h1>
            <p className="text-[10px] text-indigo-300/60 font-semibold tracking-widest uppercase">Management</p>
          </div>
        </div>
      </div>

      {/* Menu Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                isActive
                  ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 shadow-lg shadow-indigo-500/5'
                  : 'text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]'
              }`}
            >
              {/* Active Indicator bar */}
              {isActive && (
                <span className="absolute left-0 top-1/3 bottom-1/3 w-1 rounded-r-lg bg-indigo-500"></span>
              )}
              
              <Icon className={`h-5 w-5 transition-transform duration-200 ${
                isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:scale-105'
              }`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer / Info */}
      <div className="p-6 border-t border-white/5 bg-slate-950/20">
        <div className="flex items-center space-x-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
          <div>
            <p className="text-xs font-semibold text-slate-300">Server v2.4-stable</p>
            <p className="text-[10px] text-slate-500">All modules active</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
