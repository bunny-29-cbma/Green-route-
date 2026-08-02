import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { INITIAL_BADGES, INITIAL_COUPONS } from '../../data/mockData';
import { Award, Leaf, Zap, ShieldCheck, Ticket, X, Check, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EcoRewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EcoRewardsModal: React.FC<EcoRewardsModalProps> = ({ isOpen, onClose }) => {
  const { user, setUser, ecoMetrics } = useApp();
  const [activeTab, setActiveTab] = useState<'badges' | 'coupons' | 'certificate'>('badges');
  const [redeemedCodes, setRedeemedCodes] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleRedeem = (code: string, cost: number) => {
    if (user.greenPoints < cost) return;
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    setUser((prev) => ({ ...prev, greenPoints: prev.greenPoints - cost }));
    setRedeemedCodes((prev) => [...prev, code]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 text-slate-100 shadow-2xl space-y-6">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-400">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Eco Rewards & Achievements</h3>
              <p className="text-xs text-amber-400 font-semibold">
                Available Green Points: {user.greenPoints} Pts
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('badges')}
            className={`flex-1 py-2 px-3 rounded-lg transition-all ${
              activeTab === 'badges' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sustainability Badges
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`flex-1 py-2 px-3 rounded-lg transition-all ${
              activeTab === 'coupons' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Redeem Coupons
          </button>
          <button
            onClick={() => setActiveTab('certificate')}
            className={`flex-1 py-2 px-3 rounded-lg transition-all ${
              activeTab === 'certificate' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Green Certificate
          </button>
        </div>

        {/* TAB 1: BADGES */}
        {activeTab === 'badges' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-80 overflow-y-auto pr-1">
            {INITIAL_BADGES.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border transition-all text-xs flex items-center gap-3 ${
                  badge.unlocked
                    ? 'bg-amber-950/30 border-amber-500/40 text-amber-100'
                    : 'bg-slate-950 border-slate-800 text-slate-400 opacity-60'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{badge.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{badge.description}</p>
                  {badge.unlocked ? (
                    <span className="text-[10px] text-emerald-400 font-bold block mt-1">Unlocked</span>
                  ) : (
                    <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-amber-400 h-full" style={{ width: `${badge.progress}%` }} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: COUPONS */}
        {activeTab === 'coupons' && (
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {INITIAL_COUPONS.map((c) => {
              const isRedeemed = redeemedCodes.includes(c.code);
              return (
                <div
                  key={c.code}
                  className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between text-xs"
                >
                  <div className="space-y-1">
                    <span className="font-bold text-amber-300 font-mono text-sm px-2 py-0.5 bg-amber-950/60 rounded border border-amber-800/40">
                      {c.code}
                    </span>
                    <p className="text-slate-300 font-medium">{c.description}</p>
                    <span className="text-slate-500 text-[10px] block">Cost: {c.pointsCost} Green Points</span>
                  </div>

                  <button
                    disabled={isRedeemed || user.greenPoints < c.pointsCost}
                    onClick={() => handleRedeem(c.code, c.pointsCost)}
                    className="py-2 px-4 bg-gradient-to-r from-amber-500 to-emerald-500 hover:from-amber-400 hover:to-emerald-400 text-slate-950 font-bold rounded-xl disabled:opacity-40 transition-all"
                  >
                    {isRedeemed ? 'Redeemed ✓' : `Redeem (${c.pointsCost} Pts)`}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: GREEN MOBILITY CERTIFICATE */}
        {activeTab === 'certificate' && (
          <div className="bg-slate-950 border-2 border-emerald-500/40 rounded-2xl p-6 text-center space-y-3 relative overflow-hidden">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
              <FileText className="w-8 h-8" />
            </div>

            <h4 className="text-lg font-bold text-white uppercase tracking-wider">
              Official Green Mobility Certificate
            </h4>
            <p className="text-xs text-slate-400">
              This certifies that <span className="text-emerald-400 font-bold">{user.name}</span> has actively reduced carbon emissions by utilizing the GreenRoute Smart Matching Engine.
            </p>

            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">CO₂ Emissions Saved</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">{ecoMetrics.totalCo2SavedKg} kg</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Fuel Conserved</span>
                <span className="font-bold text-teal-300 font-mono text-sm">{ecoMetrics.totalFuelSavedLitres} L</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-500">
              Issued by GreenRoute Sustainable Platform • Verified via Smart India Hackathon Innovation Standard
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
