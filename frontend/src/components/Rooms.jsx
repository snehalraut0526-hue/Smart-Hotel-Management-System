import React, { useState } from 'react';
import { 
  Thermometer, Sun, Power, AlertTriangle, 
  Sparkles, Coffee, UserCheck, ShieldCheck, Check
} from 'lucide-react';

const STATUS_OPTIONS = ['All', 'Available', 'Occupied', 'Cleaning', 'Maintenance'];
const TYPE_OPTIONS = ['All', 'Deluxe Suite', 'Executive Room', 'Standard Room', 'Grand Suite'];

function Rooms({ rooms, setRooms }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [editingRoom, setEditingRoom] = useState(null);

  // Filter Rooms
  const filteredRooms = rooms.filter(room => {
    const statusMatch = statusFilter === 'All' || room.status === statusFilter;
    const typeMatch = typeFilter === 'All' || room.type === typeFilter;
    return statusMatch && typeMatch;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25';
      case 'Occupied':
        return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/25';
      case 'Cleaning':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/25';
      case 'Maintenance':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/25';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/25';
    }
  };

  const updateRoomStatus = (roomId, newStatus) => {
    setRooms(prev => prev.map(room => 
      room.id === roomId ? { ...room, status: newStatus } : room
    ));
    setEditingRoom(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Room Inventory</h1>
          <p className="text-slate-400 mt-1">Monitor real-time room statuses and assign service protocols.</p>
        </div>
      </div>

      {/* Filter controls */}
      <div className="glass-panel p-5 rounded-2xl flex flex-wrap gap-4 items-center justify-between border border-white/[0.04]">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex flex-col space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 text-sm rounded-xl bg-slate-900 border border-white/5 text-slate-200 focus:outline-none"
            >
              {STATUS_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">Room Category</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 text-sm rounded-xl bg-slate-900 border border-white/5 text-slate-200 focus:outline-none"
            >
              {TYPE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-400 font-semibold bg-slate-900/40 px-3.5 py-2 border border-white/5 rounded-xl">
          Showing {filteredRooms.length} of {rooms.length} Rooms
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredRooms.map(room => (
          <div 
            key={room.id}
            className="glass-panel rounded-2xl overflow-hidden shadow-lg border border-white/[0.04] flex flex-col justify-between group hover:border-white/10 hover:shadow-indigo-500/[0.02] transition-all duration-300"
          >
            {/* Top portion */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-extrabold text-white">Room {room.number}</h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">{room.type}</p>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${getStatusStyle(room.status)}`}>
                  {room.status}
                </span>
              </div>

              {/* Price & Floor Info */}
              <div className="flex items-center justify-between text-xs text-slate-400 py-3 border-y border-white/5">
                <span>Floor {room.floor}</span>
                <span className="text-white font-extrabold text-sm">₹{room.price.toLocaleString()} <span className="text-slate-400 text-xs font-normal">/ night</span></span>
              </div>

              {/* IoT quick status indicators */}
              <div className="grid grid-cols-3 gap-2 py-1 text-[11px] font-medium text-slate-400">
                <div className={`flex items-center space-x-1.5 p-1.5 rounded-lg ${room.acPower ? 'bg-indigo-500/10 text-indigo-300' : 'bg-slate-900/60'}`}>
                  <Power className="h-3.5 w-3.5" />
                  <span>{room.acPower ? 'AC On' : 'AC Off'}</span>
                </div>
                <div className="flex items-center space-x-1.5 p-1.5 rounded-lg bg-slate-900/60">
                  <Thermometer className="h-3.5 w-3.5 text-orange-400" />
                  <span>{room.temp}°C</span>
                </div>
                <div className={`flex items-center space-x-1.5 p-1.5 rounded-lg ${room.dnd ? 'bg-red-500/10 text-red-300' : 'bg-slate-900/60'}`}>
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{room.dnd ? 'DND' : 'Ready'}</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 bg-slate-950/40 border-t border-white/5 flex items-center justify-between">
              <button 
                onClick={() => setEditingRoom(room)}
                className="w-full bg-slate-900 hover:bg-slate-850 hover:text-white border border-white/5 hover:border-white/10 text-slate-300 py-2 rounded-xl text-xs font-bold transition duration-150"
              >
                Change Room Status
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Status Modal */}
      {editingRoom && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-md rounded-2xl overflow-hidden border border-white/10 shadow-2xl animate-scaleUp">
            <div className="p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">Room Status Console</h3>
              <p className="text-xs text-slate-400 mt-1">Set physical property status of Room {editingRoom.number}</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-sm py-1.5 border-b border-white/5">
                <span className="text-slate-400">Current Status:</span>
                <span className="font-bold text-white">{editingRoom.status}</span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {['Available', 'Occupied', 'Cleaning', 'Maintenance'].map(status => (
                  <button
                    key={status}
                    onClick={() => updateRoomStatus(editingRoom.id, status)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${
                      editingRoom.status === status
                        ? 'bg-indigo-500/15 border-indigo-500/40 text-white'
                        : 'bg-slate-900 border-white/5 text-slate-400 hover:border-white/10 hover:text-white'
                    }`}
                  >
                    <span>{status}</span>
                    {editingRoom.status === status && <Check className="h-4 w-4 text-indigo-400" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-950/40 border-t border-white/5 flex items-center justify-end space-x-3">
              <button 
                onClick={() => setEditingRoom(null)}
                className="px-4 py-2 bg-slate-900 border border-white/5 text-slate-400 hover:text-white text-xs font-bold rounded-xl transition duration-150"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Rooms;
