import React, { useState, useEffect } from 'react';
import type { PassengerRide, FoodOrder, SmartMatchResult } from '../../types';
import { Navigation, MapPin, Store, Utensils, User, Car, Shield, CheckCircle } from 'lucide-react';

interface InteractiveMapProps {
  ride?: PassengerRide | null;
  foodOrder?: FoodOrder | null;
  match?: SmartMatchResult | null;
  height?: string;
  showWaypoints?: boolean;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  ride,
  foodOrder,
  match,
  height = 'h-96',
  showWaypoints = true,
}) => {
  const [riderProgress, setRiderProgress] = useState(35); // 0 to 100% path progress simulation

  // Simulate smooth rider movement on the map
  useEffect(() => {
    const interval = setInterval(() => {
      setRiderProgress((prev) => (prev >= 95 ? 10 : prev + 1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full ${height} bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl group`}>
      
      {/* Canvas / Vector Grid Representation of City Map */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-70" />
      
      {/* Stylized Urban Roads & Bridges Layer */}
      <svg className="absolute inset-0 w-full h-full text-slate-800" xmlns="http://www.w3.org/2000/svg">
        <path d="M 0 100 Q 200 150 400 120 T 800 200 T 1200 180" fill="none" stroke="currentColor" strokeWidth="18" strokeOpacity="0.4" />
        <path d="M 150 0 Q 220 200 250 400 T 350 700" fill="none" stroke="currentColor" strokeWidth="14" strokeOpacity="0.4" />
        <path d="M 50 350 Q 300 250 600 380 T 1000 300" fill="none" stroke="currentColor" strokeWidth="16" strokeOpacity="0.4" />
      </svg>

      {/* DIRECT PASSENGER ROUTE (Solid Blue Polyline) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="directRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path
          d="M 120 220 L 780 180"
          fill="none"
          stroke="url(#directRouteGrad)"
          strokeWidth="4"
          strokeDasharray="6 4"
        />
      </svg>

      {/* GREENROUTE OPTIMIZED COMBINED ROUTE (Dashed Emerald Polyline with Detour) */}
      {ride?.hasCombinedFoodDelivery && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="greenRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          <path
            d="M 120 220 Q 320 110 420 120 T 600 240 L 780 180"
            fill="none"
            stroke="url(#greenRouteGrad)"
            strokeWidth="6"
            className="animate-pulse"
          />
        </svg>
      )}

      {/* WAYPOINT PINS & MARKERS */}
      
      {/* 1. Passenger Pickup (Tech Park) */}
      <div className="absolute top-[200px] left-[100px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/pin z-20">
        <div className="px-2.5 py-1 bg-slate-900/90 border border-blue-500/50 rounded-lg text-[10px] font-bold text-blue-300 shadow-md mb-1 flex items-center gap-1">
          <User className="w-3 h-3 text-blue-400" />
          <span>Passenger Pickup</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center text-blue-300 shadow-lg shadow-blue-500/30">
          <MapPin className="w-4 h-4" />
        </div>
      </div>

      {/* 2. Restaurant Pickup (Green Eco Eats) */}
      {ride?.hasCombinedFoodDelivery && (
        <div className="absolute top-[105px] left-[400px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 animate-fade-in">
          <div className="px-2.5 py-1 bg-emerald-950/95 border border-emerald-400/60 rounded-lg text-[10px] font-bold text-emerald-300 shadow-md mb-1 flex items-center gap-1">
            <Store className="w-3 h-3 text-emerald-400" />
            <span>Green Eco Eats</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 shadow-lg shadow-emerald-500/50">
            <Utensils className="w-5 h-5 text-emerald-300 animate-bounce" />
          </div>
        </div>
      )}

      {/* 3. Food Delivery Customer Dropoff */}
      {ride?.hasCombinedFoodDelivery && (
        <div className="absolute top-[225px] left-[580px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 animate-fade-in">
          <div className="px-2.5 py-1 bg-amber-950/95 border border-amber-400/60 rounded-lg text-[10px] font-bold text-amber-300 shadow-md mb-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>Food Customer Dropoff</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 shadow-lg shadow-amber-500/30">
            <MapPin className="w-4 h-4 text-amber-400" />
          </div>
        </div>
      )}

      {/* 4. Passenger Final Dropoff (Metro Station) */}
      <div className="absolute top-[160px] left-[760px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
        <div className="px-2.5 py-1 bg-slate-900/90 border border-indigo-500/50 rounded-lg text-[10px] font-bold text-indigo-300 shadow-md mb-1 flex items-center gap-1">
          <MapPin className="w-3 h-3 text-indigo-400" />
          <span>Metro Station Dropoff</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center text-indigo-300 shadow-lg shadow-indigo-500/30">
          <CheckCircle className="w-4 h-4 text-indigo-400" />
        </div>
      </div>

      {/* ANIMATED RIDER VEHICLE (Scooter / EV moving along coordinates) */}
      <div
        className="absolute z-30 transition-all duration-700 ease-out"
        style={{
          top: ride?.hasCombinedFoodDelivery ? `${120 + Math.sin(riderProgress / 10) * 40}px` : '200px',
          left: `${120 + (riderProgress / 100) * 640}px`,
        }}
      >
        <div className="relative flex flex-col items-center">
          <div className="px-2 py-0.5 bg-emerald-500 text-slate-950 rounded-md text-[10px] font-extrabold shadow-md mb-1 whitespace-nowrap">
            ⚡ {ride?.riderName || 'Rider Vikram'}
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-400 text-slate-950 border-2 border-white flex items-center justify-center shadow-xl shadow-emerald-500/50 animate-pulse">
            <Car className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* MAP LEGEND OVERLAY */}
      <div className="absolute bottom-3 left-3 z-30 bg-slate-900/90 backdrop-blur-md border border-slate-800 p-2.5 rounded-xl text-[11px] text-slate-300 flex items-center gap-4 shadow-xl">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-1 bg-blue-500 rounded-full" />
          <span>Passenger Route</span>
        </div>
        {ride?.hasCombinedFoodDelivery && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 font-semibold">Combined Eco Detour</span>
          </div>
        )}
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <Navigation className="w-3.5 h-3.5 text-emerald-400" />
          <span>GPS Live Tracking</span>
        </div>
      </div>

      {/* LIVE SPEED & METRIC HUD OVERLAY */}
      <div className="absolute top-3 right-3 z-30 bg-slate-900/90 backdrop-blur-md border border-emerald-500/30 px-3 py-2 rounded-xl text-xs text-emerald-300 font-mono shadow-xl flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>AVG SPEED: 28 KM/H</span>
      </div>

    </div>
  );
};
