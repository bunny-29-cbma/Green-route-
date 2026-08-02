import React from 'react';
import { useApp } from '../../store/AppContext';
import { InteractiveMap } from '../maps/InteractiveMap';
import {
  Navigation,
  Sparkles,
  CheckCircle,
  XCircle,
  Zap,
  DollarSign,
  Leaf,
  Flame,
  ShieldCheck,
  MapPin,
  Utensils,
  Clock,
  ArrowRight,
} from 'lucide-react';

export const RiderView: React.FC = () => {
  const {
    activeRide,
    activeFoodOrders,
    smartMatchCandidate,
    isMatchPopupOpen,
    triggerMatchSimulation,
    acceptSmartMatch,
    declineSmartMatch,
    ecoMetrics,
  } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Top Rider HUD */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-emerald-500/20">
            ⚡
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white">Vikram Singh</h3>
              <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 font-bold rounded-md border border-emerald-500/30">
                Ather 450X EV Rider
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
              <span>Vehicle: KA-01-EV-4092</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">KYC & DL Verified</span>
            </p>
          </div>
        </div>

        {/* Trigger Simulation Button */}
        <button
          onClick={triggerMatchSimulation}
          className="py-3 px-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2 text-xs"
        >
          <Sparkles className="w-4 h-4 animate-spin" />
          <span>Simulate Incoming Smart Route Food Match</span>
        </button>
      </div>

      {/* Main Rider View Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Navigation Map */}
        <div className="lg:col-span-2 space-y-4">
          <InteractiveMap ride={activeRide} height="h-[480px]" />

          {/* Waypoint Timeline */}
          {activeRide?.hasCombinedFoodDelivery && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-slate-100 shadow-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Navigation className="w-4 h-4 text-emerald-400" />
                <span>Turn-by-Turn Dual Navigation Steps</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="bg-slate-950 p-3 rounded-xl border border-blue-500/30 text-xs space-y-1">
                  <span className="text-[10px] text-blue-400 font-bold block">STEP 1</span>
                  <span className="font-bold text-white block">Passenger Pickup</span>
                  <span className="text-slate-400 text-[10px]">Tech Park Gate 2</span>
                </div>

                <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-500/50 text-xs space-y-1 animate-pulse">
                  <span className="text-[10px] text-emerald-400 font-bold block">STEP 2 (FOOD PICKUP)</span>
                  <span className="font-bold text-emerald-300 block">Green Eco Eats</span>
                  <span className="text-slate-300 text-[10px]">Order #ORD-9931</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-amber-500/30 text-xs space-y-1">
                  <span className="text-[10px] text-amber-400 font-bold block">STEP 3</span>
                  <span className="font-bold text-white block">Food Customer Drop</span>
                  <span className="text-slate-400 text-[10px]">Cyber Heights Tower B</span>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-indigo-500/30 text-xs space-y-1">
                  <span className="text-[10px] text-indigo-400 font-bold block">STEP 4</span>
                  <span className="font-bold text-white block">Passenger Dropoff</span>
                  <span className="text-slate-400 text-[10px]">Metro Station</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Rider Metrics & Earnings Panel */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 text-slate-100 shadow-xl">
            <h4 className="text-base font-bold text-white flex items-center justify-between">
              <span>Today's Earnings & Carbon</span>
              <span className="text-xs text-emerald-400 font-mono">+₹840.00</span>
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Rides + Combo Trips</span>
                <span className="text-xl font-bold font-mono text-white">8 Trips</span>
              </div>
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Eco Bonus Earned</span>
                <span className="text-xl font-bold font-mono text-emerald-400">₹240.00</span>
              </div>
            </div>

            <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-500/30 space-y-2 text-xs">
              <div className="flex items-center justify-between text-emerald-300 font-bold">
                <span className="flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 text-emerald-400" />
                  <span>Fuel Saved Today</span>
                </span>
                <span className="font-mono">4.2 Litres</span>
              </div>
              <div className="flex items-center justify-between text-teal-300 font-bold">
                <span className="flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-teal-400" />
                  <span>CO₂ Avoided</span>
                </span>
                <span className="font-mono">9.7 kg</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SMART ROUTE MATCHING ENGINE POPUP MODAL */}
      {isMatchPopupOpen && smartMatchCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative w-full max-w-lg bg-slate-900 border-2 border-emerald-500 rounded-3xl p-6 text-slate-100 shadow-2xl space-y-5">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
                  <Zap className="w-7 h-7 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white">Smart GreenRoute Food Match!</h3>
                  <p className="text-xs text-emerald-400">Nearby meal pickup naturally along your active route</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-500 text-slate-950 font-black text-xs rounded-full">
                +₹{smartMatchCandidate.riderExtraPayout} EXTRA
              </span>
            </div>

            {/* Smart Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[11px] text-slate-400 block">Route Deviation:</span>
                <span className="font-mono font-bold text-white text-base">+{smartMatchCandidate.routeDeviationKm} km</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Added Travel Delay:</span>
                <span className="font-mono font-bold text-amber-300 text-base">+{smartMatchCandidate.addedTimeMins} mins</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">Fuel Consumption Saved:</span>
                <span className="font-mono font-bold text-emerald-400 text-base">+{smartMatchCandidate.fuelSavedLitres} L</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">CO₂ Emissions Reduced:</span>
                <span className="font-mono font-bold text-teal-300 text-base">+{smartMatchCandidate.co2SavedKg} kg</span>
              </div>
            </div>

            {/* Order Details */}
            <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1">
              <div className="flex items-center justify-between text-white font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Utensils className="w-4 h-4" />
                  <span>Green Eco Eats ( इंडिरानगर )</span>
                </span>
                <span className="text-slate-400 font-mono">2 items</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                Dropoff: Priya Nair (Cyber Heights Tower B) • 0.6 km from passenger trajectory
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={declineSmartMatch}
                className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1"
              >
                <XCircle className="w-4 h-4" />
                <span>Decline Match</span>
              </button>

              <button
                onClick={acceptSmartMatch}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-1"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Accept Combined Trip</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
