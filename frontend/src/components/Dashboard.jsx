import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid
} from 'recharts';
import { 
  TrendingUp, BedDouble, CalendarCheck, Users, 
  DollarSign, Wrench, ShieldCheck, Zap
} from 'lucide-react';

const REVENUE_DATA = [
  { day: 'Mon', revenue: 14000, occupancy: 65 },
  { day: 'Tue', revenue: 19000, occupancy: 70 },
  { day: 'Wed', revenue: 22000, occupancy: 78 },
  { day: 'Thu', revenue: 18000, occupancy: 72 },
  { day: 'Fri', revenue: 29000, occupancy: 88 },
  { day: 'Sat', revenue: 35000, occupancy: 95 },
  { day: 'Sun', revenue: 32000, occupancy: 90 }
];

function Dashboard({ rooms, bookings, guests, setActiveTab }) {
  // Compute Stats
  const totalRooms = rooms.length;
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const maintenanceCount = rooms.filter(r => r.status === 'Maintenance' || r.status === 'Cleaning').length;
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedCount / totalRooms) * 100) : 0;
  
  const totalRevenue = bookings
    .filter(b => b.status === 'Checked In' || b.status === 'Confirmed')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const activeGuestsCount = guests.filter(g => g.status === 'Active').length;

  const stats = [
    { 
      label: 'Occupancy Rate', 
      value: `${occupancyRate}%`, 
      sub: `${occupiedCount} of ${totalRooms} Rooms Occupied`, 
      icon: BedDouble, 
      color: 'from-blue-500 to-indigo-600',
      shadow: 'shadow-blue-500/10'
    },
    { 
      label: 'Total Revenue', 
      value: `₹${totalRevenue.toLocaleString()}`, 
      sub: 'Active & Confirmed stays', 
      icon: DollarSign, 
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/10'
    },
    { 
      label: 'Active Guests', 
      value: activeGuestsCount, 
      sub: 'Currently checked in', 
      icon: Users, 
      color: 'from-violet-500 to-purple-600',
      shadow: 'shadow-violet-500/10'
    },
    { 
      label: 'Under Service', 
      value: maintenanceCount, 
      sub: 'Cleaning & Maintenance', 
      icon: Wrench, 
      color: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/10'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Resort Overview</h1>
          <p className="text-slate-400 mt-1">Real-time occupancy analytics, financial snapshots, and IoT monitoring.</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-xs bg-slate-900 border border-white/5 text-slate-400 px-3 py-2 rounded-xl">
            Auto-Syncing in 15s
          </span>
          <button 
            onClick={() => setActiveTab('smart')}
            className="flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/20 transition-all duration-200"
          >
            <Zap className="h-4 w-4" />
            <span>Launch Smart Console</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx} 
              className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between h-40 shadow-xl border border-white/[0.04]"
            >
              {/* Background Glow */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-[0.03] blur-xl rounded-full`}></div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">{stat.label}</span>
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg ${stat.shadow}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-3xl font-extrabold text-white tracking-tight">{stat.value}</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">{stat.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Occupancy and Revenue Area Chart */}
        <div className="glass-panel p-6 rounded-2xl lg:col-span-2 shadow-xl border border-white/[0.04] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-white">Occupancy & Revenue Trend</h3>
              <p className="text-xs text-slate-400 mt-1">Weekly progress of bookings and guest occupancy levels.</p>
            </div>
            <div className="flex items-center space-x-4 text-xs font-semibold">
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                <span className="text-slate-300">Revenue</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                <span className="text-slate-300">Occupancy %</span>
              </div>
            </div>
          </div>

          <div className="h-72 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#475569" fontSize={11} tickLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }} 
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" name="Revenue (₹)" />
                <Area type="monotone" dataKey="occupancy" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorOccupancy)" name="Occupancy (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Room Category Distribution */}
        <div className="glass-panel p-6 rounded-2xl shadow-xl border border-white/[0.04] flex flex-col">
          <div>
            <h3 className="text-lg font-bold text-white">Room Type Performance</h3>
            <p className="text-xs text-slate-400 mt-1">Average daily rate and popularity metrics.</p>
          </div>

          <div className="mt-6 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              {[
                { name: 'Deluxe Suite', price: 3500, occupancy: 85, color: 'bg-indigo-500' },
                { name: 'Executive Room', price: 4500, occupancy: 70, color: 'bg-purple-500' },
                { name: 'Standard Room', price: 2000, occupancy: 60, color: 'bg-blue-500' },
                { name: 'Grand Suite', price: 7500, occupancy: 95, color: 'bg-emerald-500' }
              ].map((cat, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-200">{cat.name}</span>
                    <span className="text-slate-400">₹{cat.price}/night — <span className="text-indigo-400 font-bold">{cat.occupancy}%</span></span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${cat.color}`} 
                      style={{ width: `${cat.occupancy}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Optimized Pricing Active</span>
              </span>
              <button 
                onClick={() => setActiveTab('rooms')}
                className="text-indigo-400 hover:text-indigo-300 font-bold transition duration-150"
              >
                View Rooms →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Layout - Recent Activity & Booking Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity List */}
        <div className="glass-panel p-6 rounded-2xl lg:col-span-2 shadow-xl border border-white/[0.04]">
          <h3 className="text-lg font-bold text-white mb-5">Recent Reservation Activity</h3>
          <div className="space-y-4">
            {bookings.slice(0, 3).map((booking, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition duration-150"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                    {booking.roomNumber}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100">{booking.guestName}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Stay: {booking.checkIn} to {booking.checkOut}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                    booking.status === 'Checked In' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                      : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/25'
                  }`}>
                    {booking.status}
                  </span>
                  <span className="text-sm font-extrabold text-white">₹{booking.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Operations Console */}
        <div className="glass-panel p-6 rounded-2xl shadow-xl border border-white/[0.04] flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Front Desk Operations</h3>
            <p className="text-xs text-slate-400">Launch standard guest desk procedures.</p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 mt-5">
            <button 
              onClick={() => setActiveTab('bookings')}
              className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900 border border-white/5 hover:border-indigo-500/30 hover:bg-slate-900/60 transition duration-150 text-slate-300 group"
            >
              <CalendarCheck className="h-6 w-6 text-indigo-400 group-hover:scale-105 transition" />
              <span className="text-xs font-semibold mt-2.5">Book Guest</span>
            </button>
            <button 
              onClick={() => setActiveTab('rooms')}
              className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900 border border-white/5 hover:border-indigo-500/30 hover:bg-slate-900/60 transition duration-150 text-slate-300 group"
            >
              <BedDouble className="h-6 w-6 text-indigo-400 group-hover:scale-105 transition" />
              <span className="text-xs font-semibold mt-2.5">Room Grid</span>
            </button>
            <button 
              onClick={() => setActiveTab('guests')}
              className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900 border border-white/5 hover:border-indigo-500/30 hover:bg-slate-900/60 transition duration-150 text-slate-300 group"
            >
              <Users className="h-6 w-6 text-indigo-400 group-hover:scale-105 transition" />
              <span className="text-xs font-semibold mt-2.5">Guests list</span>
            </button>
            <button 
              onClick={() => setActiveTab('smart')}
              className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900 border border-white/5 hover:border-indigo-500/30 hover:bg-slate-900/60 transition duration-150 text-slate-300 group"
            >
              <Zap className="h-6 w-6 text-indigo-400 group-hover:scale-105 transition" />
              <span className="text-xs font-semibold mt-2.5">IoT Controls</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
