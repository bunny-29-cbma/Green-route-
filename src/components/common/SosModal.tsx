import React from 'react';
import { useApp } from '../../store/AppContext';
import { ShieldAlert, PhoneCall, MapPin, X, AlertTriangle } from 'lucide-react';

export const SosModal: React.FC = () => {
  const { isSosActive, toggleSos, user } = useApp();

  if (!isSosActive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/90 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border-2 border-rose-600 rounded-3xl p-6 text-slate-100 shadow-2xl space-y-5 text-center">
        
        <button onClick={toggleSos} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-full bg-rose-600/20 border-2 border-rose-500 flex items-center justify-center text-rose-500 animate-bounce">
          <ShieldAlert className="w-10 h-10" />
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">EMERGENCY SOS DISPATCHED</h2>
          <p className="text-xs text-rose-300 mt-1">
            Live GPS Location & Ride Tracking Telemetry sent to Emergency Contacts & Local Authorities
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-2xl border border-rose-800/40 text-xs space-y-2 text-left">
          <div className="flex items-center justify-between text-slate-300">
            <span>Passenger Name:</span>
            <span className="font-bold text-white">{user.name}</span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span>Live Coordinates:</span>
            <span className="font-mono text-emerald-400">12.9716° N, 77.5946° E</span>
          </div>
          <div className="flex items-center justify-between text-slate-300">
            <span>Assigned Driver:</span>
            <span className="font-bold text-slate-200">Vikram Singh (KA-01-EV-4092)</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="tel:112"
            className="flex-1 py-3.5 px-4 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-600/40"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call 112 Helpline</span>
          </a>
          <button
            onClick={toggleSos}
            className="py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-all"
          >
            Deactivate SOS
          </button>
        </div>

      </div>
    </div>
  );
};
