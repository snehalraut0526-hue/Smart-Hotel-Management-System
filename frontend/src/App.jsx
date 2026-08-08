import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Rooms from './components/Rooms';
import Bookings from './components/Bookings';
import Guests from './components/Guests';
import SmartControls from './components/SmartControls';
import { Bell, Search, Settings } from 'lucide-react';

const INITIAL_ROOMS = [
  { id: 101, number: "101", type: "Deluxe Suite", price: 3500, status: "Available", floor: 1, temp: 22, lightColor: "#FFD700", lightIntensity: 80, acPower: true, dnd: false, housekeeping: false },
  { id: 102, number: "102", type: "Standard Room", price: 2000, status: "Occupied", floor: 1, temp: 24, lightColor: "#FFFFFF", lightIntensity: 50, acPower: false, dnd: true, housekeeping: false },
  { id: 103, number: "103", type: "Standard Room", price: 2000, status: "Cleaning", floor: 1, temp: 21, lightColor: "#FF5555", lightIntensity: 10, acPower: false, dnd: false, housekeeping: true },
  { id: 201, number: "201", type: "Executive Room", price: 4500, status: "Available", floor: 2, temp: 20, lightColor: "#4488FF", lightIntensity: 90, acPower: true, dnd: false, housekeeping: false },
  { id: 202, number: "202", type: "Executive Room", price: 4500, status: "Occupied", floor: 2, temp: 23, lightColor: "#FFFFFF", lightIntensity: 70, acPower: true, dnd: false, housekeeping: false },
  { id: 203, number: "203", type: "Deluxe Suite", price: 3500, status: "Maintenance", floor: 2, temp: 22, lightColor: "#000000", lightIntensity: 0, acPower: false, dnd: false, housekeeping: false },
  { id: 301, number: "301", type: "Grand Suite", price: 7500, status: "Occupied", floor: 3, temp: 19, lightColor: "#8A2BE2", lightIntensity: 100, acPower: true, dnd: true, housekeeping: false },
  { id: 302, number: "302", type: "Grand Suite", price: 7500, status: "Available", floor: 3, temp: 22, lightColor: "#FFFFFF", lightIntensity: 60, acPower: false, dnd: false, housekeeping: false }
];

const INITIAL_BOOKINGS = [
  { id: "BK-1082", guestName: "Rahul Sharma", guestPhone: "9876543210", roomNumber: "102", checkIn: "2026-08-08", checkOut: "2026-08-12", status: "Checked In", totalAmount: 8000 },
  { id: "BK-1083", guestName: "Sneha Patil", guestPhone: "9876543211", roomNumber: "202", checkIn: "2026-08-09", checkOut: "2026-08-14", status: "Confirmed", totalAmount: 22500 },
  { id: "BK-1084", guestName: "David Miller", guestPhone: "9012345678", roomNumber: "301", checkIn: "2026-08-05", checkOut: "2026-08-10", status: "Checked In", totalAmount: 37500 },
  { id: "BK-1085", guestName: "Priya Patel", guestPhone: "8987654321", roomNumber: "101", checkIn: "2026-08-15", checkOut: "2026-08-18", status: "Confirmed", totalAmount: 10500 }
];

const INITIAL_GUESTS = [
  { id: "GST-001", name: "Rahul Sharma", phone: "9876543210", email: "rahul@gmail.com", roomNumber: "102", status: "Active" },
  { id: "GST-002", name: "Sneha Patil", phone: "9876543211", email: "sneha@gmail.com", roomNumber: "202", status: "Active" },
  { id: "GST-003", name: "David Miller", phone: "9012345678", email: "david@yahoo.com", roomNumber: "301", status: "Active" },
  { id: "GST-004", name: "Vikram Malhotra", phone: "8123456789", email: "vikram@outlook.com", roomNumber: "103", status: "Checked Out" }
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [guests, setGuests] = useState(INITIAL_GUESTS);

  // IoT controls for rooms
  const updateRoomIoT = (roomId, updates) => {
    setRooms(prevRooms => prevRooms.map(room => 
      room.id === roomId ? { ...room, ...updates } : room
    ));
  };

  const addBooking = (newBooking) => {
    const bookingId = `BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const booking = { ...newBooking, id: bookingId };
    
    // Add to bookings list
    setBookings(prev => [booking, ...prev]);

    // Update room status to Occupied/Confirmed
    setRooms(prevRooms => prevRooms.map(room => 
      room.number === booking.roomNumber 
        ? { ...room, status: booking.status === "Checked In" ? "Occupied" : "Available" } 
        : room
    ));

    // Upsert guest list
    const existingGuest = guests.find(g => g.phone === booking.guestPhone);
    if (!existingGuest) {
      const guestId = `GST-${Math.floor(100 + Math.random() * 900)}`;
      const newGuest = {
        id: guestId,
        name: booking.guestName,
        phone: booking.guestPhone,
        email: `${booking.guestName.toLowerCase().replace(/\s+/g, '')}@example.com`,
        roomNumber: booking.roomNumber,
        status: booking.status === "Checked In" ? "Active" : "Checked Out"
      };
      setGuests(prev => [newGuest, ...prev]);
    }
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // Handle side-effects of status change
        if (newStatus === "Checked Out") {
          // Set room status to Cleaning
          setRooms(prevRooms => prevRooms.map(r => r.number === b.roomNumber ? { ...r, status: "Cleaning" } : r));
          // Set guest status to Checked Out
          setGuests(prevGuests => prevGuests.map(g => g.name === b.guestName ? { ...g, status: "Checked Out" } : g));
        } else if (newStatus === "Checked In") {
          // Set room status to Occupied
          setRooms(prevRooms => prevRooms.map(r => r.number === b.roomNumber ? { ...r, status: "Occupied" } : r));
          // Set guest status to Active
          setGuests(prevGuests => prevGuests.map(g => g.name === b.guestName ? { ...g, status: "Active" } : g));
        }
        return { ...b, status: newStatus };
      }
      return b;
    }));
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard rooms={rooms} bookings={bookings} guests={guests} setActiveTab={setActiveTab} />;
      case 'rooms':
        return <Rooms rooms={rooms} setRooms={setRooms} />;
      case 'bookings':
        return (
          <Bookings 
            bookings={bookings} 
            rooms={rooms} 
            addBooking={addBooking} 
            updateBookingStatus={updateBookingStatus} 
          />
        );
      case 'guests':
        return <Guests guests={guests} />;
      case 'smart':
        return <SmartControls rooms={rooms} updateRoomIoT={updateRoomIoT} />;
      default:
        return <Dashboard rooms={rooms} bookings={bookings} guests={guests} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#070A13] overflow-hidden text-slate-200">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 glass-panel border-b border-white/5 flex items-center justify-between px-8 z-10">
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input 
                type="text" 
                placeholder="Search rooms, guests, bookings..."
                className="w-full pl-10 pr-4 py-2 text-sm rounded-lg placeholder-slate-500 bg-slate-900/60 border border-white/5 text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {/* System Status Indicators */}
            <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs text-emerald-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>All IoT Devices Online</span>
            </div>

            {/* Notification Badge */}
            <button className="relative p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-300 hover:text-white transition duration-150">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-indigo-500"></span>
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-3 pl-4 border-l border-white/10">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-100">Hotel Admin</p>
                <p className="text-xs text-slate-400">Grand Aura Resort</p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/10">
                HA
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Pages Mount */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#090C16]">
          {renderActiveComponent()}
        </main>
      </div>
    </div>
  );
}

export default App;
