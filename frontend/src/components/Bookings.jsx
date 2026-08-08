import React, { useState } from 'react';
import { 
  Plus, Search, Calendar, CreditCard, 
  Trash2, Check, ArrowRightLeft, ShieldAlert
} from 'lucide-react';

function Bookings({ bookings, rooms, addBooking, updateBookingStatus }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Booking Form States
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [selectedRoomNumber, setSelectedRoomNumber] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [initialStatus, setInitialStatus] = useState('Confirmed');

  // Filter Bookings
  const filteredBookings = bookings.filter(b => 
    b.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.roomNumber.includes(searchTerm) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Available Rooms for booking selection
  const availableRooms = rooms.filter(r => r.status === 'Available');

  // Calculate Amount
  const getCalculateAmount = () => {
    if (!selectedRoomNumber || !checkIn || !checkOut) return 0;
    const room = rooms.find(r => r.number === selectedRoomNumber);
    if (!room) return 0;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return diffDays * room.price;
  };

  const handleCreateBooking = (e) => {
    e.preventDefault();
    if (!guestName || !guestPhone || !selectedRoomNumber || !checkIn || !checkOut) return;

    const totalAmount = getCalculateAmount();
    addBooking({
      guestName,
      guestPhone,
      roomNumber: selectedRoomNumber,
      checkIn,
      checkOut,
      status: initialStatus,
      totalAmount
    });

    // Reset Form
    setGuestName('');
    setGuestPhone('');
    setSelectedRoomNumber('');
    setCheckIn('');
    setCheckOut('');
    setInitialStatus('Confirmed');
    setShowAddModal(false);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Checked In':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Confirmed':
        return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      case 'Checked Out':
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
      case 'Cancelled':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Guest Bookings</h1>
          <p className="text-slate-400 mt-1">Manage check-ins, reservations, and room charges.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/20 transition-all duration-200"
        >
          <Plus className="h-4.5 w-4.5" />
          <span>New Reservation</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between border border-white/[0.04]">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <input 
            type="text" 
            placeholder="Search booking ID, guest name, or room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl placeholder-slate-500 bg-slate-900 border border-white/5 text-slate-200 focus:outline-none"
          />
        </div>
        
        <div className="text-xs text-slate-400 font-semibold bg-slate-900/40 px-3.5 py-2 border border-white/5 rounded-xl">
          Total Bookings Listed: {filteredBookings.length}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-white/[0.04] shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/40 text-slate-400 border-b border-white/5 text-[10px] uppercase font-bold tracking-wider">
                <th className="p-4 pl-6">Booking ID</th>
                <th className="p-4">Guest Details</th>
                <th className="p-4 text-center">Room</th>
                <th className="p-4">Stay Interval</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.01] transition-all">
                    <td className="p-4 pl-6 font-bold text-indigo-400">{b.id}</td>
                    <td className="p-4">
                      <div>
                        <div className="font-semibold text-slate-100">{b.guestName}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{b.guestPhone}</div>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="inline-block px-2.5 py-1 bg-slate-900 border border-white/5 text-slate-200 font-bold rounded-lg text-xs">
                        {b.roomNumber}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2 text-xs text-slate-300">
                        <span>{b.checkIn}</span>
                        <ArrowRightLeft className="h-3 w-3 text-slate-500" />
                        <span>{b.checkOut}</span>
                      </div>
                    </td>
                    <td className="p-4 font-bold text-slate-100">₹{b.totalAmount.toLocaleString()}</td>
                    <td className="p-4 text-center">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${getStatusBadge(b.status)}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right space-x-2.5">
                      {b.status === 'Confirmed' && (
                        <button 
                          onClick={() => updateBookingStatus(b.id, 'Checked In')}
                          className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-xs font-bold transition"
                        >
                          Check In
                        </button>
                      )}
                      {b.status === 'Checked In' && (
                        <button 
                          onClick={() => updateBookingStatus(b.id, 'Checked Out')}
                          className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-lg text-xs font-bold transition"
                        >
                          Check Out
                        </button>
                      )}
                      {(b.status === 'Confirmed' || b.status === 'Checked In') && (
                        <button 
                          onClick={() => updateBookingStatus(b.id, 'Cancelled')}
                          className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 p-1.5 rounded-lg transition inline-flex items-center justify-center"
                          title="Cancel Booking"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-slate-500 font-semibold">
                    No bookings found matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Booking Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl overflow-hidden border border-white/10 shadow-2xl animate-scaleUp">
            <div className="p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white">Create New Reservation</h3>
              <p className="text-xs text-slate-400 mt-1">Book an available hotel room for an arriving guest.</p>
            </div>

            <form onSubmit={handleCreateBooking}>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Guest Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. John Doe"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-slate-100 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Guest Phone</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. 9876543210"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-slate-100 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Select Room</label>
                    <select
                      required
                      value={selectedRoomNumber}
                      onChange={(e) => setSelectedRoomNumber(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-slate-100 text-sm focus:outline-none"
                    >
                      <option value="">-- Choose Room --</option>
                      {availableRooms.map(r => (
                        <option key={r.id} value={r.number}>
                          Room {r.number} ({r.type} - ₹{r.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Initial Status</label>
                    <select
                      value={initialStatus}
                      onChange={(e) => setInitialStatus(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-slate-100 text-sm focus:outline-none"
                    >
                      <option value="Confirmed">Confirmed (Reserved)</option>
                      <option value="Checked In">Check In Directly</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Check In Date</label>
                    <input 
                      type="date" 
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-slate-100 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Check Out Date</label>
                    <input 
                      type="date" 
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 text-slate-100 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                {/* Estimate Calculator */}
                {selectedRoomNumber && checkIn && checkOut && (
                  <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-between text-xs">
                    <span className="text-indigo-300 font-semibold">Estimated Total stay charge:</span>
                    <span className="text-white font-extrabold text-sm">₹{getCalculateAmount().toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-950/40 border-t border-white/5 flex items-center justify-end space-x-3">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-900 border border-white/5 text-slate-400 hover:text-white text-xs font-bold rounded-xl transition duration-150"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-bold rounded-xl shadow transition duration-150"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bookings;
