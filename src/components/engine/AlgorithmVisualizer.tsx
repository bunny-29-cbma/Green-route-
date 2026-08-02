import React, { useState } from 'react';
import { generateDijkstraGraph, evaluateSmartMatch } from '../../engine/smartMatcher';
import { INITIAL_RIDE, INITIAL_FOOD_ORDER } from '../../data/mockData';
import { Cpu, Zap, ArrowRight, CheckCircle2, XCircle, BarChart3, Sliders, ShieldCheck } from 'lucide-react';

export const AlgorithmVisualizer: React.FC = () => {
  const [maxDelayMins, setMaxDelayMins] = useState<number>(6);
  const graph = generateDijkstraGraph();
  
  const matchResult = evaluateSmartMatch(INITIAL_RIDE, INITIAL_FOOD_ORDER, maxDelayMins);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Proprietary Smart Route Matching Engine
              <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-300 rounded-full font-mono">
                Dijkstra & A* AI Engine
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Interactive node graph & mathematical feasibility engine for combined passenger + food trips
            </p>
          </div>
        </div>

        {/* Status Indicator */}
        <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-bold text-sm ${
          matchResult.isFeasible
            ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400'
            : 'bg-rose-950/60 border-rose-500/40 text-rose-400'
        }`}>
          {matchResult.isFeasible ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Smart Match FEASIBLE</span>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 text-rose-400" />
              <span>Match REJECTED</span>
            </>
          )}
        </div>
      </div>

      {/* Interactive Controls & Parameter Adjuster */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/80 p-4 rounded-xl border border-slate-800">
        <div>
          <label className="text-xs font-semibold text-slate-300 flex items-center justify-between mb-2">
            <span>Max Allowed Passenger Delay Limit:</span>
            <span className="font-mono text-emerald-400 font-bold">{maxDelayMins} mins</span>
          </label>
          <input
            type="range"
            min={3}
            max={12}
            step={0.5}
            value={maxDelayMins}
            onChange={(e) => setMaxDelayMins(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>3m (Strict)</span>
            <span>6m (Standard)</span>
            <span>12m (Relaxed)</span>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-xs text-slate-400">Inconvenience Penalty Score:</span>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  matchResult.passengerInconvenienceScore > 80
                    ? 'bg-rose-500'
                    : matchResult.passengerInconvenienceScore > 50
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
                style={{ width: `${matchResult.passengerInconvenienceScore}%` }}
              />
            </div>
            <span className="font-mono font-bold text-xs">{matchResult.passengerInconvenienceScore}%</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 text-xs">
          <div className="text-right">
            <span className="text-slate-400 block">Passenger Fare Discount</span>
            <span className="font-bold text-emerald-400 text-sm">₹{matchResult.passengerDiscount} OFF</span>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="text-right">
            <span className="text-slate-400 block">Rider Bonus Payout</span>
            <span className="font-bold text-teal-300 text-sm">+₹{matchResult.riderExtraPayout}</span>
          </div>
        </div>
      </div>

      {/* Visual Graph Representation */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <span>Dijkstra Node Graph Path Analysis</span>
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {graph.nodes.map((node) => {
            const isPickup = node.id === 'A';
            const isRestaurant = node.id === 'B';
            const isFoodCust = node.id === 'C';
            const isPassDrop = node.id === 'D';

            return (
              <div
                key={node.id}
                className={`p-3 rounded-xl border transition-all text-xs flex flex-col justify-between ${
                  isRestaurant || isFoodCust
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : isPickup || isPassDrop
                    ? 'bg-blue-950/40 border-blue-500/40 text-blue-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold font-mono text-sm px-1.5 py-0.5 bg-slate-800 rounded">
                    Node {node.id}
                  </span>
                  <span className="text-[10px] capitalize opacity-80">{node.type}</span>
                </div>
                <span className="font-medium text-white mb-2 leading-tight">{node.label}</span>
                <div className="text-[10px] text-slate-400 font-mono">
                  {node.lat.toFixed(4)}, {node.lng.toFixed(4)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mathematical Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Route Deviation (ΔD)</span>
          <span className="text-xl font-bold font-mono text-white">+{matchResult.routeDeviationKm} km</span>
          <span className="text-[10px] text-slate-500 block mt-1">vs direct passenger trip</span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Added Delay (ΔT)</span>
          <span className="text-xl font-bold font-mono text-amber-300">+{matchResult.addedTimeMins} mins</span>
          <span className="text-[10px] text-slate-500 block mt-1">incl. 2m handoff buffer</span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Fuel Saved</span>
          <span className="text-xl font-bold font-mono text-emerald-400">+{matchResult.fuelSavedLitres} L</span>
          <span className="text-[10px] text-slate-500 block mt-1">by eliminating solo food trip</span>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">CO₂ Emissions Saved</span>
          <span className="text-xl font-bold font-mono text-teal-300">+{matchResult.co2SavedKg} kg</span>
          <span className="text-[10px] text-slate-500 block mt-1">2.31 kg CO₂ per L fuel</span>
        </div>
      </div>

      {/* Waypoint Trajectory Timeline */}
      <div>
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Calculated Waypoint Execution Path
        </h4>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
          {matchResult.waypoints.map((wp, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-2 p-2 bg-slate-900 rounded-lg flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                  wp.type.includes('restaurant') || wp.type.includes('food')
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                }`}>
                  {idx + 1}
                </div>
                <div className="overflow-hidden">
                  <span className="font-semibold text-white truncate block">{wp.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">ETA: {wp.eta}</span>
                </div>
              </div>
              {idx < matchResult.waypoints.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-600 self-center hidden sm:block flex-shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

    </div>
  );
};
