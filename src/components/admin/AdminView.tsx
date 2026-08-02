import React from 'react';
import { useApp } from '../../store/AppContext';
import { AlgorithmVisualizer } from '../engine/AlgorithmVisualizer';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  ShieldAlert,
  Flame,
  Leaf,
  Trees,
  TrendingUp,
  Zap,
  Cpu,
  BarChart3,
  Users,
  Activity,
} from 'lucide-react';

const analyticsData = [
  { day: 'Mon', fuelSaved: 180, co2Saved: 415, combinedTrips: 210 },
  { day: 'Tue', fuelSaved: 220, co2Saved: 508, combinedTrips: 260 },
  { day: 'Wed', fuelSaved: 290, co2Saved: 670, combinedTrips: 340 },
  { day: 'Thu', fuelSaved: 240, co2Saved: 554, combinedTrips: 280 },
  { day: 'Fri', fuelSaved: 340, co2Saved: 785, combinedTrips: 410 },
  { day: 'Sat', fuelSaved: 410, co2Saved: 947, combinedTrips: 490 },
  { day: 'Sun', fuelSaved: 380, co2Saved: 878, combinedTrips: 450 },
];

export const AdminView: React.FC = () => {
  const { ecoMetrics } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Top Executive Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-slate-100 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Fuel Saved</span>
            <Flame className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-white font-mono">
            {ecoMetrics.totalFuelSavedLitres} <span className="text-xs text-emerald-400 font-normal">Litres</span>
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% vs last week</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-slate-100 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>CO₂ Emissions Reduced</span>
            <Leaf className="w-5 h-5 text-teal-400" />
          </div>
          <div className="text-2xl font-extrabold text-white font-mono">
            {ecoMetrics.totalCo2SavedKg} <span className="text-xs text-teal-400 font-normal">kg CO₂</span>
          </div>
          <div className="text-[11px] text-teal-400 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+22.1% reduction</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-slate-100 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Combined Route Trips</span>
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-white font-mono">
            {ecoMetrics.totalCombinedTrips} <span className="text-xs text-amber-300 font-normal">Trips</span>
          </div>
          <div className="text-[11px] text-amber-300 flex items-center gap-1 font-medium">
            <span>94.2% AI Match Feasibility Rate</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-slate-100 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Trees Equivalent Saved</span>
            <Trees className="w-5 h-5 text-green-400" />
          </div>
          <div className="text-2xl font-extrabold text-white font-mono">
            {ecoMetrics.treesEquivalentSaved} <span className="text-xs text-green-400 font-normal">Trees</span>
          </div>
          <div className="text-[11px] text-green-400 flex items-center gap-1 font-medium">
            <span>Forest impact rating</span>
          </div>
        </div>

      </div>

      {/* Proprietary AI Smart Route Matching Sandbox */}
      <AlgorithmVisualizer />

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Weekly Carbon Emission Reduction Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center justify-between">
            <span className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span>Weekly CO₂ Emissions Reduced (kg)</span>
            </span>
            <span className="text-xs text-emerald-400 font-mono">Real-time</span>
          </h4>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="co2Saved" stroke="#10b981" fillOpacity={1} fill="url(#co2Grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Demand Forecasting & Zone Hotspots */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            <span>AI Demand Forecasting & Zone Hotspots</span>
          </h4>

          <div className="space-y-3 text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Indiranagar 100ft Road</span>
                <span className="text-slate-400 text-[10px]">High food order volume + active rides</span>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 bg-rose-500/20 text-rose-400 font-bold rounded-lg border border-rose-500/30">
                  PEAK 94% DEMAND
                </span>
                <span className="text-slate-400 block text-[10px] mt-0.5">Surge Eco-Multiplier: 1.2x</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Tech Park Outer Ring Road</span>
                <span className="text-slate-400 text-[10px]">High commuter departure hub</span>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 font-bold rounded-lg border border-emerald-500/30">
                  HIGH 88% MATCH RATE
                </span>
                <span className="text-slate-400 block text-[10px] mt-0.5">Eco Discount: -₹30</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Koramangala 5th Block</span>
                <span className="text-slate-400 text-[10px]">Moderate lunch demand</span>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 font-bold rounded-lg border border-amber-500/30">
                  MODERATE 62%
                </span>
                <span className="text-slate-400 block text-[10px] mt-0.5 font-mono">Standard Eco Fare</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
