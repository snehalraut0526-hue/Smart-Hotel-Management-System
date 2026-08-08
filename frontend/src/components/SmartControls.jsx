import React, { useState } from 'react';
import { 
  Power, Thermometer, Sun, AlertTriangle, 
  Wifi, Sparkles, Lightbulb, Check, ChevronRight
} from 'lucide-react';

const LIGHT_PRESETS = [
  { name: 'Warm Amber', color: '#FFD700' },
  { name: 'Daylight', color: '#FFFFFF' },
  { name: 'Relaxing Blue', color: '#4488FF' },
  { name: 'Midnight Purple', color: '#8A2BE2' },
  { name: 'Calm Green', color: '#10B981' }
];

function SmartControls({ rooms, updateRoomIoT }) {
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id || null);

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);

  return (
    <div className="space-y-6 animate-fadeIn h-full flex flex-col">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Smart Room Controls</h1>
        <p className="text-slate-400 mt-1">Simulate IoT device interactions, lighting dimmers, and thermostat relays.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        {/* Left Side: Room Selector Grid */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-white/[0.04] flex flex-col h-[520px]">
          <div className="p-4 border-b border-white/5 bg-slate-950/20">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Select Room to Connect</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
            {rooms.map(room => {
              const isSelected = room.id === selectedRoomId;
              return (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left ${
                    isSelected
                      ? 'bg-indigo-500/10 border-indigo-500/35 text-white'
                      : 'bg-slate-900 border-white/5 text-slate-400 hover:border-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {room.number}
                    </div>
                    <div>
                      <span className="text-sm font-bold block">{room.type}</span>
                      <span className="text-[10px] text-slate-500 block">Floor {room.floor}</span>
                    </div>
                  </div>
                  <ChevronRight className={`h-4 w-4 text-slate-500 transition-transform ${isSelected ? 'translate-x-1' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: IoT Device Panel */}
        <div className="lg:col-span-2 h-[520px] flex flex-col">
          {selectedRoom ? (
            <div className="glass-panel rounded-2xl border border-white/[0.04] p-6 flex flex-col justify-between h-full relative overflow-hidden">
              
              {/* Active Connection indicator */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400"></div>

              {/* Status Header */}
              <div className="flex items-start justify-between border-b border-white/5 pb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-2xl font-extrabold text-white">Room {selectedRoom.number} Control</h2>
                    <span className="flex items-center space-x-1 text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold px-2 py-0.5 rounded-full">
                      <Wifi className="h-3 w-3" />
                      <span>Connected</span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{selectedRoom.type} — Floor {selectedRoom.floor}</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest block">Room Status</span>
                  <span className="text-xs font-bold text-indigo-400 mt-0.5 block">{selectedRoom.status}</span>
                </div>
              </div>

              {/* IoT Elements Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 flex-1 overflow-y-auto pr-1">
                {/* AC Climate Control */}
                <div className="glass-card rounded-xl p-5 border border-white/[0.03] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <Thermometer className="h-5 w-5 text-orange-400" />
                      <span className="font-bold text-sm text-slate-200">AC & Thermostat</span>
                    </div>
                    <button
                      onClick={() => updateRoomIoT(selectedRoom.id, { acPower: !selectedRoom.acPower })}
                      className={`h-7 w-12 rounded-full p-0.5 transition-colors duration-200 ${
                        selectedRoom.acPower ? 'bg-indigo-500' : 'bg-slate-900 border border-white/10'
                      }`}
                    >
                      <div className={`h-6 w-6 rounded-full bg-white shadow-md transform transition-transform duration-200 ${
                        selectedRoom.acPower ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </button>
                  </div>

                  <div className={`space-y-3 transition-opacity duration-200 ${selectedRoom.acPower ? 'opacity-100' : 'opacity-40'}`}>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Target Temp</span>
                      <span className="text-white font-extrabold text-sm">{selectedRoom.temp}°C</span>
                    </div>
                    <input
                      type="range"
                      min="16"
                      max="30"
                      disabled={!selectedRoom.acPower}
                      value={selectedRoom.temp}
                      onChange={(e) => updateRoomIoT(selectedRoom.id, { temp: parseInt(e.target.value) })}
                      className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <div className="flex justify-between text-[9px] text-slate-600 font-bold">
                      <span>16°C</span>
                      <span>30°C</span>
                    </div>
                  </div>
                </div>

                {/* Lighting Control */}
                <div className="glass-card rounded-xl p-5 border border-white/[0.03] space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <Lightbulb className="h-5 w-5 text-yellow-400" />
                    <span className="font-bold text-sm text-slate-200">Room Lighting</span>
                  </div>

                  <div className="space-y-4">
                    {/* Intensity Dimmer */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Dimmer Level</span>
                        <span className="text-white font-extrabold">{selectedRoom.lightIntensity}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={selectedRoom.lightIntensity}
                        onChange={(e) => updateRoomIoT(selectedRoom.id, { lightIntensity: parseInt(e.target.value) })}
                        className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>

                    {/* Presets */}
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">Color Presets</span>
                      <div className="flex space-x-2">
                        {LIGHT_PRESETS.map(preset => (
                          <button
                            key={preset.name}
                            onClick={() => updateRoomIoT(selectedRoom.id, { lightColor: preset.color })}
                            className="h-7 w-7 rounded-full border border-white/10 relative transition hover:scale-105"
                            style={{ backgroundColor: preset.color }}
                            title={preset.name}
                          >
                            {selectedRoom.lightColor === preset.color && (
                              <Check className="h-4.5 w-4.5 text-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Modes */}
                <div className="glass-card rounded-xl p-5 border border-white/[0.03] md:col-span-2 space-y-4">
                  <span className="font-bold text-sm text-slate-200 block">Service Protocol Status</span>

                  <div className="grid grid-cols-2 gap-4">
                    {/* DND */}
                    <button
                      onClick={() => updateRoomIoT(selectedRoom.id, { dnd: !selectedRoom.dnd })}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        selectedRoom.dnd 
                          ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' 
                          : 'bg-slate-900 border-white/5 text-slate-400 hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-3 text-left">
                        <AlertTriangle className="h-5 w-5" />
                        <div>
                          <span className="text-xs font-bold block">Do Not Disturb</span>
                          <span className="text-[9px] opacity-70 block">Privacy protocol</span>
                        </div>
                      </div>
                      <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                        selectedRoom.dnd ? 'border-rose-400 bg-rose-400/20' : 'border-slate-700'
                      }`}>
                        {selectedRoom.dnd && <Check className="h-3 w-3 text-rose-300" />}
                      </div>
                    </button>

                    {/* Housekeeping */}
                    <button
                      onClick={() => updateRoomIoT(selectedRoom.id, { housekeeping: !selectedRoom.housekeeping })}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        selectedRoom.housekeeping 
                          ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300' 
                          : 'bg-slate-900 border-white/5 text-slate-400 hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-3 text-left">
                        <Sparkles className="h-5 w-5" />
                        <div>
                          <span className="text-xs font-bold block">Housekeeping</span>
                          <span className="text-[9px] opacity-70 block">Request cleanup</span>
                        </div>
                      </div>
                      <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                        selectedRoom.housekeeping ? 'border-indigo-400 bg-indigo-400/20' : 'border-slate-700'
                      }`}>
                        {selectedRoom.housekeeping && <Check className="h-3 w-3 text-indigo-300" />}
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Console log summary footer */}
              <div className="p-3 bg-slate-950/40 border border-white/5 rounded-xl flex items-center justify-between text-[11px] text-slate-500">
                <span>Relay System Active</span>
                <span>Modbus ID: #809{selectedRoom.number} — Protocol MQTT</span>
              </div>

            </div>
          ) : (
            <div className="glass-panel rounded-2xl border border-white/[0.04] p-6 flex items-center justify-center h-full text-slate-500 font-bold">
              Please select a room to view controls.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SmartControls;
