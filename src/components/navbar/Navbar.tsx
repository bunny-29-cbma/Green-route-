import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import type { UserRole } from '../../types';
import { RegisterModal } from '../auth/RegisterModal';
import {
  Leaf,
  Car,
  Utensils,
  ShieldAlert,
  Award,
  Flame,
  CheckCircle2,
  Lock,
  UserPlus,
  Zap,
} from 'lucide-react';

interface NavbarProps {
  onOpenRewards: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRewards }) => {
  const { role, setRole, user, ecoMetrics, isSosActive, toggleSos, triggerRegistrationOtp } = useApp();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const roleTabs: { id: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'passenger', label: 'Passenger', icon: <Car className="w-4 h-4" />, desc: 'Ride & Food App' },
    { id: 'rider', label: 'Rider Driver', icon: <Zap className="w-4 h-4" />, desc: 'Smart Delivery Nav' },
    { id: 'restaurant', label: 'Restaurant', icon: <Utensils className="w-4 h-4" />, desc: 'Partner Portal' },
    { id: 'admin', label: 'Admin AI Hub', icon: <ShieldAlert className="w-4 h-4" />, desc: 'Eco Command Center' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800 text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-green-400 text-slate-950 shadow-lg shadow-emerald-500/25">
              <Leaf className="w-7 h-7" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-950 flex items-center justify-center text-[9px] font-black text-slate-950">
                AI
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-white bg-clip-text text-transparent">
                  GreenRoute
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full">
                  Smart Mobility
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                AI Ride Sharing + Food Delivery Optimization Engine
              </p>
            </div>
          </div>

          {/* Role Switcher Tabs */}
          <div className="hidden lg:flex items-center bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            {roleTabs.map((tab) => {
              const active = role === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setRole(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
                    active
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Metrics & Profile controls */}
          <div className="flex items-center gap-3">
            
            {/* Live Eco Ticker */}
            <div className="hidden md:flex items-center gap-3 bg-emerald-950/40 border border-emerald-500/20 px-3.5 py-1.5 rounded-xl text-xs">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <Flame className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="font-bold">{ecoMetrics.totalFuelSavedLitres} L</span>
                <span className="text-slate-400">Fuel</span>
              </div>
              <div className="h-3 w-px bg-slate-800" />
              <div className="flex items-center gap-1.5 text-teal-300">
                <Leaf className="w-4 h-4 text-teal-300" />
                <span className="font-bold">{ecoMetrics.totalCo2SavedKg} kg</span>
                <span className="text-slate-400">CO₂</span>
              </div>
            </div>

            {/* Register New Account via OTP Button */}
            <button
              onClick={() => setIsRegisterOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 hover:border-emerald-400 text-emerald-300 rounded-xl transition-all text-xs font-bold"
            >
              <UserPlus className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Register via OTP</span>
            </button>

            {/* Green Points & Rewards */}
            <button
              onClick={onOpenRewards}
              className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-amber-500/30 rounded-xl hover:border-amber-400 transition-all text-xs"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-amber-300">{user.greenPoints}</span>
              <span className="text-slate-400 hidden sm:inline">Pts</span>
            </button>

            {/* OTP Status & Trigger */}
            <div className="flex items-center gap-2">
              {user.isOtpVerified ? (
                <div className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline font-semibold">OTP Verified</span>
                </div>
              ) : (
                <button
                  onClick={() => triggerRegistrationOtp(user.phone, role)}
                  className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-amber-500/20 border border-amber-500/40 text-amber-300 rounded-lg animate-pulse"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Verify OTP</span>
                </button>
              )}
            </div>

            {/* SOS Trigger Button */}
            <button
              onClick={toggleSos}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                isSosActive
                  ? 'bg-rose-600 text-white animate-bounce shadow-lg shadow-rose-600/50'
                  : 'bg-rose-950/40 border border-rose-800/40 text-rose-400 hover:bg-rose-900/50'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="hidden sm:inline">SOS</span>
            </button>

          </div>

        </div>

        {/* Mobile Role Switcher Tabs */}
        <div className="lg:hidden flex items-center justify-between bg-slate-900/90 p-1.5 rounded-xl border border-slate-800 mb-3">
          {roleTabs.map((tab) => {
            const active = role === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setRole(tab.id)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.icon}
                <span className="text-[11px]">{tab.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} />
    </header>
  );
};
