import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { SAMPLE_LOCATIONS } from '../../data/mockData';
import { InteractiveMap } from '../maps/InteractiveMap';
import {
  Car,
  Utensils,
  MapPin,
  Leaf,
  ShieldAlert,
  Wallet,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle,
  Clock,
  Sparkles,
  Zap,
  ArrowRight,
  Search,
} from 'lucide-react';

export const PassengerView: React.FC = () => {
  const {
    user,
    activeRide,
    bookRide,
    restaurants,
    menuItems,
    cart,
    addToCart,
    removeFromCart,
    placeFoodOrder,
    activeFoodOrders,
    triggerRegistrationOtp,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'ride' | 'food' | 'wallet'>('ride');
  const [selectedPickup, setSelectedPickup] = useState(SAMPLE_LOCATIONS[0].id);
  const [selectedDropoff, setSelectedDropoff] = useState(SAMPLE_LOCATIONS[1].id);
  const [isEcoShareSelected, setIsEcoShareSelected] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState(SAMPLE_LOCATIONS[3].id);

  const handleBooking = () => {
    if (!user.isOtpVerified) {
      triggerRegistrationOtp(user.phone, 'passenger');
      return;
    }
    const pLoc = SAMPLE_LOCATIONS.find((l) => l.id === selectedPickup) || SAMPLE_LOCATIONS[0];
    const dLoc = SAMPLE_LOCATIONS.find((l) => l.id === selectedDropoff) || SAMPLE_LOCATIONS[1];
    bookRide(pLoc, dLoc);
  };

  const handleFoodCheckout = () => {
    if (!user.isOtpVerified) {
      triggerRegistrationOtp(user.phone, 'passenger');
      return;
    }
    const dLoc = SAMPLE_LOCATIONS.find((l) => l.id === deliveryLocation) || SAMPLE_LOCATIONS[3];
    placeFoodOrder(dLoc);
  };

  const cartSubtotal = cart.reduce((acc, ci) => acc + ci.menuItem.price * ci.quantity, 0);

  return (
    <div className="space-y-6">
      
      {/* Sub Navigation Bar */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-2 rounded-2xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('ride')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'ride'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Book & Track Ride</span>
          </button>

          <button
            onClick={() => setActiveTab('food')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'food'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Green Food Store</span>
            {cart.length > 0 && (
              <span className="px-2 py-0.5 text-xs bg-slate-950 text-emerald-400 rounded-full font-bold">
                {cart.reduce((a, c) => a + c.quantity, 0)}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'wallet'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>Wallet & History</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
          <Leaf className="w-4 h-4" />
          <span>Eco Ride Passenger Dashboard</span>
        </div>
      </div>

      {/* TAB 1: BOOK & TRACK RIDE */}
      {activeTab === 'ride' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Booking Controls */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 text-slate-100 shadow-xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <span>Book Eco Passenger Ride</span>
            </h3>

            {/* Pickup & Dropoff Selectors */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Pickup Location:
                </label>
                <select
                  value={selectedPickup}
                  onChange={(e) => setSelectedPickup(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-emerald-400 outline-none"
                >
                  {SAMPLE_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} ({loc.address})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Destination Dropoff:
                </label>
                <select
                  value={selectedDropoff}
                  onChange={(e) => setSelectedDropoff(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:border-emerald-400 outline-none"
                >
                  {SAMPLE_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} ({loc.address})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Eco Share Toggle Option */}
            <div
              onClick={() => setIsEcoShareSelected(!isEcoShareSelected)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isEcoShareSelected
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-white text-sm">Green Eco-Share Ride</span>
                </div>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full">
                  SAVE ₹25 & 15 Pts
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Allows rider to deliver food orders along your route. Max delay limit: +4 mins.
              </p>
            </div>

            {/* Fare Breakdown */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Base Distance Fare:</span>
                <span className="font-mono">₹210</span>
              </div>
              {isEcoShareSelected && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Eco-Share Food Detour Discount:</span>
                  <span className="font-mono">-₹25</span>
                </div>
              )}
              <div className="border-t border-slate-800 pt-2 flex justify-between text-sm font-bold text-white">
                <span>Total Payable:</span>
                <span className="font-mono text-emerald-400">₹{isEcoShareSelected ? 185 : 210}</span>
              </div>
            </div>

            <button
              onClick={handleBooking}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              <span>Confirm & Request Eco Ride</span>
            </button>
          </div>

          {/* Map & Live Ride Tracking HUD */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Live Eco Detour Banner if active */}
            {activeRide?.hasCombinedFoodDelivery && (
              <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/40 p-4 rounded-2xl flex items-center justify-between text-slate-100 shadow-xl animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                      Green Eco-Share Delivery Active!
                      <span className="px-2 py-0.5 text-[10px] bg-emerald-500 text-slate-950 rounded-full font-extrabold">
                        -0.84 kg CO₂
                      </span>
                    </h4>
                    <p className="text-xs text-slate-300">
                      Rider Vikram is picking up an order at Green Eco Eats along your path. Added delay: +3 mins.
                    </p>
                  </div>
                </div>
                <div className="text-right font-mono text-xs text-emerald-400">
                  <span className="block font-bold text-sm">+25 GREEN PTS</span>
                  <span>₹25 DISCOUNT</span>
                </div>
              </div>
            )}

            {/* Interactive Map */}
            <InteractiveMap ride={activeRide} height="h-[440px]" />

            {/* Active Driver Details */}
            {activeRide && (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between text-slate-100 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-lg text-emerald-400">
                    ⚡
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{activeRide.riderName}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <span className="font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                        {activeRide.vehicleNo}
                      </span>
                      <span>Ather 450X EV</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right text-xs">
                    <span className="text-slate-400 block">Driver Contact</span>
                    <span className="font-mono font-bold text-slate-200">{activeRide.riderPhone}</span>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* TAB 2: GREEN FOOD STORE (SWIGGY/ZOMATO STYLE) */}
      {activeTab === 'food' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Restaurant & Food Catalog */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search & Filter Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search eco-certified restaurants, bowls, pizzas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:border-emerald-400 outline-none"
                />
              </div>
            </div>

            {/* Restaurant Cards */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Utensils className="w-5 h-5 text-emerald-400" />
                <span>Eco Certified Restaurants</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {restaurants.map((rest) => (
                  <div
                    key={rest.id}
                    className="bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl overflow-hidden transition-all shadow-xl group"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={rest.image}
                        alt={rest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-emerald-500 text-slate-950 font-extrabold text-[10px] px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                        <Leaf className="w-3 h-3" />
                        <span>ZERO-CARBON PACKAGED</span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white text-base">{rest.name}</h4>
                        <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-xs font-bold rounded-lg">
                          ★ {rest.rating}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>{rest.cuisine.join(', ')}</span>
                        <span>•</span>
                        <span className="text-emerald-400 font-medium">{rest.avgPreparationTime} mins prep</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Menu Items */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">Popular Eco Menu Items</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex gap-4 items-center justify-between text-slate-100 shadow-lg"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 border border-emerald-400 flex items-center justify-center p-0.5">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        </span>
                        <h5 className="font-bold text-sm text-white">{item.name}</h5>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
                      <span className="text-sm font-bold text-emerald-400 font-mono block">₹{item.price}</span>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                      <button
                        onClick={() => addToCart(item)}
                        className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/50 hover:bg-emerald-500 hover:text-slate-950 text-emerald-300 text-xs font-bold rounded-lg transition-all"
                      >
                        + ADD
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Cart & Checkout Drawer */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 text-slate-100 shadow-xl h-fit">
            <h3 className="text-lg font-bold text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
                <span>Your Eco Food Cart</span>
              </span>
              <span className="text-xs font-mono text-slate-400">{cart.length} items</span>
            </h3>

            {cart.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-xs">
                Your food cart is currently empty. Add items from the menu above!
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {cart.map((ci) => (
                    <div key={ci.menuItem.id} className="flex items-center justify-between text-xs bg-slate-950 p-3 rounded-xl">
                      <div>
                        <span className="font-semibold text-white block">{ci.menuItem.name}</span>
                        <span className="text-slate-400 font-mono">₹{ci.menuItem.price} each</span>
                      </div>

                      <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg p-1">
                        <button onClick={() => removeFromCart(ci.menuItem.id)} className="p-1 hover:text-rose-400">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono font-bold text-white">{ci.quantity}</span>
                        <button onClick={() => addToCart(ci.menuItem)} className="p-1 hover:text-emerald-400">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">
                    Delivery Destination:
                  </label>
                  <select
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:border-emerald-400 outline-none"
                  >
                    {SAMPLE_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subtotal & Promo */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span className="font-mono">₹{cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Eco Combo Discount (GREEN20):</span>
                    <span className="font-mono">-₹35</span>
                  </div>
                  <div className="border-t border-slate-800 pt-2 flex justify-between text-sm font-bold text-white">
                    <span>Total Amount:</span>
                    <span className="font-mono text-emerald-400">₹{Math.max(0, cartSubtotal - 35)}</span>
                  </div>
                </div>

                <button
                  onClick={handleFoodCheckout}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Place Order with Green Delivery</span>
                </button>
              </div>
            )}
          </div>

        </div>
      )}

      {/* TAB 3: WALLET & HISTORY */}
      {activeTab === 'wallet' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 text-slate-100 shadow-xl max-w-2xl mx-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">GreenRoute Eco Wallet</h3>
                <p className="text-xs text-slate-400">UPI / Razorpay Integrated Instant Wallet</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Available Balance</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">₹{user.walletBalance}</span>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Recent Green Transactions
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2.5 bg-slate-900 rounded-lg">
                <div>
                  <span className="font-semibold text-white block">Eco Ride + Food Combo Cashback</span>
                  <span className="text-slate-500 text-[10px]">Today, 02:45 PM</span>
                </div>
                <span className="font-bold text-emerald-400 font-mono">+₹45.00</span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-slate-900 rounded-lg">
                <div>
                  <span className="font-semibold text-white block">Ride Payment (Tech Park to Metro)</span>
                  <span className="text-slate-500 text-[10px]">Yesterday, 06:10 PM</span>
                </div>
                <span className="font-bold text-slate-300 font-mono">-₹185.00</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
