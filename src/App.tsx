import React, { useState } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { Navbar } from './components/navbar/Navbar';
import { PassengerView } from './components/passenger/PassengerView';
import { RiderView } from './components/rider/RiderView';
import { RestaurantView } from './components/restaurant/RestaurantView';
import { AdminView } from './components/admin/AdminView';
import { OtpModal } from './components/auth/OtpModal';
import { EcoRewardsModal } from './components/rewards/EcoRewardsModal';
import { SosModal } from './components/common/SosModal';
import { Leaf, Award, Shield, HeartHandshake } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { role } = useApp();
  const [isRewardsOpen, setIsRewardsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-emerald-500 selection:text-slate-950 flex flex-col justify-between">
      
      <div>
        <Navbar onOpenRewards={() => setIsRewardsOpen(true)} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {role === 'passenger' && <PassengerView />}
          {role === 'rider' && <RiderView />}
          {role === 'restaurant' && <RestaurantView />}
          {role === 'admin' && <AdminView />}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 py-6 text-slate-400 text-xs mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-bold text-white">GreenRoute Platform</span>
            <span>— AI Sustainable Mobility & Smart Route Matching Engine</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-500">
            <span>Built for SIH & National Innovation Events</span>
            <span>•</span>
            <span className="text-emerald-400 font-mono">Dijkstra & A* Optimization</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <OtpModal />
      <EcoRewardsModal isOpen={isRewardsOpen} onClose={() => setIsRewardsOpen(false)} />
      <SosModal />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
