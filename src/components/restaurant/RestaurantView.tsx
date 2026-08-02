import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import type { MenuItem } from '../../types';
import {
  Utensils,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';

export const RestaurantView: React.FC = () => {
  const {
    restaurants,
    menuItems,
    addMenuItem,
    toggleMenuItemAvailability,
    activeFoodOrders,
    updateOrderStatus,
    user,
    triggerRegistrationOtp,
  } = useApp();

  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemPrice, setNewItemPrice] = useState(280);
  const [newItemCat, setNewItemCat] = useState('Healthy Bowls');
  const [newItemPrepTime, setNewItemPrepTime] = useState(12);

  const restaurant = restaurants[0]; // Active Green Eco Eats

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.isOtpVerified) {
      triggerRegistrationOtp(user.phone, 'restaurant');
      return;
    }
    addMenuItem({
      restaurantId: restaurant.id,
      name: newItemName || 'Green Protein Salad',
      description: newItemDesc || 'Fresh organic greens with pumpkin seeds and eco dressing.',
      price: Number(newItemPrice),
      category: newItemCat,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80',
      isVeg: true,
      isAvailable: true,
      ecoPackaging: true,
      prepTimeMins: Number(newItemPrepTime),
    });
    setIsAddItemModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Restaurant Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-emerald-500/40 shadow-lg">
            <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white">{restaurant.name}</h3>
              <span className="px-2.5 py-0.5 text-xs bg-emerald-500/20 text-emerald-300 font-bold rounded-full border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                FSSAI Verified: {restaurant.fssaiNumber}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Location: {restaurant.address} • Avg Prep Time: {restaurant.avgPreparationTime} mins
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddItemModalOpen(true)}
            className="py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Menu Item</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Menu Management & Live Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Live Order Pipeline Board */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              <span>Active Kitchen Orders ({activeFoodOrders.length})</span>
            </span>
            <span className="text-xs text-emerald-400 font-mono">Live Sync</span>
          </h3>

          <div className="space-y-4">
            {activeFoodOrders.map((ord) => (
              <div
                key={ord.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-slate-100 shadow-xl space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white text-sm">{ord.id}</span>
                      <span className="text-xs text-slate-400">Customer: {ord.customerName}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 block">Placed {ord.createdAt}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                      ord.status === 'placed'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : ord.status === 'preparing'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}>
                      Status: {ord.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Ordered Items */}
                <div className="space-y-2">
                  {ord.items.map((ci, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs bg-slate-950 p-2.5 rounded-xl">
                      <span className="font-medium text-white">{ci.quantity}x {ci.menuItem.name}</span>
                      <span className="font-mono text-emerald-400">₹{ci.menuItem.price * ci.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* GreenRoute Match Info Banner */}
                {ord.isCombinedWithRide && (
                  <div className="bg-emerald-950/40 border border-emerald-500/40 p-3 rounded-xl text-xs flex items-center justify-between text-emerald-300">
                    <div className="flex items-center gap-2">
                      <Leaf className="w-4 h-4 text-emerald-400" />
                      <span>Rider Vikram (Ather EV) approaching for pickup on active passenger ride!</span>
                    </div>
                    <span className="font-mono font-bold">ETA: 3m</span>
                  </div>
                )}

                {/* Status Controls */}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => updateOrderStatus(ord.id, 'preparing')}
                    className="flex-1 py-2 px-3 bg-blue-500/20 hover:bg-blue-500 text-blue-300 hover:text-slate-950 text-xs font-bold rounded-xl transition-all"
                  >
                    Mark Preparing
                  </button>
                  <button
                    onClick={() => updateOrderStatus(ord.id, 'ready_for_pickup')}
                    className="flex-1 py-2 px-3 bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 text-xs font-bold rounded-xl transition-all"
                  >
                    Mark Ready for Pickup
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items Manager */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Utensils className="w-5 h-5 text-emerald-400" />
            <span>Menu Catalog ({menuItems.length})</span>
          </h3>

          <div className="space-y-3">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between text-slate-100 shadow-lg text-xs"
              >
                <div>
                  <h5 className="font-bold text-white text-sm">{item.name}</h5>
                  <span className="text-slate-400 block font-mono">₹{item.price} • {item.prepTimeMins}m prep</span>
                </div>

                <button
                  onClick={() => toggleMenuItemAvailability(item.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    item.isAvailable
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                  }`}
                >
                  {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ADD NEW MENU ITEM MODAL */}
      {isAddItemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 text-slate-100 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Add New Eco Menu Item</h3>

            <form onSubmit={handleAddItem} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Item Name:</label>
                <input
                  type="text"
                  required
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Description:</label>
                <textarea
                  required
                  rows={2}
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Price (₹):</label>
                  <input
                    type="number"
                    required
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Prep Time (mins):</label>
                  <input
                    type="number"
                    required
                    value={newItemPrepTime}
                    onChange={(e) => setNewItemPrepTime(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddItemModalOpen(false)}
                  className="flex-1 py-2.5 px-4 bg-slate-800 text-slate-300 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 bg-emerald-500 text-slate-950 rounded-xl font-bold"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
