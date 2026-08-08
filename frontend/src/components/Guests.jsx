import React, { useState } from 'react';
import { Search, Mail, Phone, Hash } from 'lucide-react';

function Guests({ guests }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuests = guests.filter(g => 
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.phone.includes(searchTerm) ||
    g.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.roomNumber.includes(searchTerm)
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Guest Registry</h1>
        <p className="text-slate-400 mt-1">Directory of resort guests, contact records, and active rooms.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between border border-white/[0.04]">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <input 
            type="text" 
            placeholder="Search guests by name, phone, email, or room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl placeholder-slate-500 bg-slate-900 border border-white/5 text-slate-200 focus:outline-none"
          />
        </div>
        
        <div className="text-xs text-slate-400 font-semibold bg-slate-900/40 px-3.5 py-2 border border-white/5 rounded-xl">
          Active Registry Records: {filteredGuests.length}
        </div>
      </div>

      {/* Guest Directory table */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-white/[0.04] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 text-slate-400 border-b border-white/5 text-[10px] uppercase font-bold tracking-wider">
                <th className="p-4 pl-6">Guest ID</th>
                <th className="p-4">Guest Info</th>
                <th className="p-4">Contact Info</th>
                <th className="p-4 text-center">Room Assigned</th>
                <th className="p-4 pr-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredGuests.length > 0 ? (
                filteredGuests.map((guest) => (
                  <tr key={guest.id} className="hover:bg-white/[0.01] transition-all">
                    <td className="p-4 pl-6 font-bold text-indigo-400">{guest.id}</td>
                    <td className="p-4">
                      <div className="font-semibold text-slate-100">{guest.name}</div>
                    </td>
                    <td className="p-4 space-y-1">
                      <div className="flex items-center space-x-2 text-xs text-slate-300">
                        <Phone className="h-3 w-3 text-slate-500" />
                        <span>{guest.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-400">
                        <Mail className="h-3 w-3 text-slate-500" />
                        <span>{guest.email}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="inline-block px-2.5 py-1 bg-slate-900 border border-white/5 text-slate-200 font-bold rounded-lg text-xs">
                        {guest.roomNumber}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        guest.status === 'Active' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                      }`}>
                        {guest.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-slate-500 font-semibold">
                    No guests found matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Guests;
