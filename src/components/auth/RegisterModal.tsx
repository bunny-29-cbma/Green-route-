import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import type { UserRole } from '../../types';
import { User, Car, Utensils, ShieldAlert, Smartphone, X, Lock, CheckCircle2, FileText, Building, CreditCard } from 'lucide-react';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({ isOpen, onClose }) => {
  const { triggerRegistrationOtp } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('passenger');

  // Common fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');

  // Passenger specific
  const [emergencyContact, setEmergencyContact] = useState('');

  // Rider specific
  const [vehicleNo, setVehicleNo] = useState('KA-01-EV-');
  const [vehicleType, setVehicleType] = useState<'electric_scooter' | 'electric_ev' | 'hybrid' | 'cng_auto' | 'petrol_bike'>('electric_scooter');
  const [licenseNo, setLicenseNo] = useState('DL-142026');

  // Restaurant specific
  const [restaurantName, setRestaurantName] = useState('');
  const [fssaiLicense, setFssaiLicense] = useState('11223344556677');

  // Admin specific
  const [staffId, setStaffId] = useState('ADM-GREEN-99');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;

    let extraDetails = {};
    if (selectedRole === 'passenger') {
      extraDetails = { name, email, emergencyContact };
    } else if (selectedRole === 'rider') {
      extraDetails = { name, email, vehicleNo, vehicleType, licenseNo, kycVerified: true };
    } else if (selectedRole === 'restaurant') {
      extraDetails = { name, email, restaurantName, fssaiLicense };
    } else if (selectedRole === 'admin') {
      extraDetails = { name, email, staffId };
    }

    // Trigger mandatory OTP verification modal with submitted details!
    triggerRegistrationOtp(phone, selectedRole, extraDetails);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-emerald-500/40 rounded-3xl p-6 text-slate-100 shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Register Account via Mandatory OTP</span>
              <span className="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-400 font-bold rounded-full">
                Security Verified
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Select user ecosystem role below to begin registration
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-4 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setSelectedRole('passenger')}
            className={`py-2 px-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
              selectedRole === 'passenger' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Car className="w-4 h-4" />
            <span className="text-[11px]">Passenger</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('rider')}
            className={`py-2 px-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
              selectedRole === 'rider' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span className="text-[11px]">Rider</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('restaurant')}
            className={`py-2 px-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
              selectedRole === 'restaurant' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span className="text-[11px]">Restaurant</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRole('admin')}
            className={`py-2 px-2 rounded-lg flex flex-col items-center gap-1 transition-all ${
              selectedRole === 'admin' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="text-[11px]">Admin</span>
          </button>
        </div>

        {/* Role Specific Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Common Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 block mb-1 font-medium">Full Name:</label>
              <input
                type="text"
                required
                placeholder="e.g. Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-white outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1 font-medium">Email Address:</label>
              <input
                type="email"
                required
                placeholder="aarav@greenroute.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-white outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 block mb-1 font-medium flex items-center justify-between">
              <span>Mobile Phone Number (For Mandatory OTP):</span>
              <span className="text-[10px] text-emerald-400 font-mono">SMS Verification Required</span>
            </label>
            <input
              type="text"
              required
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-950 border border-emerald-500/40 rounded-xl px-3 py-2.5 text-white outline-none focus:border-emerald-400 font-mono"
            />
          </div>

          {/* ROLE SPECIFIC FIELDS */}
          
          {/* PASSENGER ROLE FIELDS */}
          {selectedRole === 'passenger' && (
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                Passenger Profile Setup
              </span>
              <div>
                <label className="text-slate-400 block mb-1">Emergency SOS Contact Phone:</label>
                <input
                  type="text"
                  placeholder="+91 99887 76655 (Mom/Spouse)"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>
          )}

          {/* RIDER ROLE FIELDS */}
          {selectedRole === 'rider' && (
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                Rider Vehicle & KYC Registration
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Vehicle Plate Number:</label>
                  <input
                    type="text"
                    required
                    placeholder="KA-01-EV-4092"
                    value={vehicleNo}
                    onChange={(e) => setVehicleNo(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400 font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Vehicle Type:</label>
                  <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400"
                  >
                    <option value="electric_scooter">Electric Scooter (Ather/Ola)</option>
                    <option value="electric_ev">Electric Car (Tata EV)</option>
                    <option value="cng_auto">CNG Eco Auto</option>
                    <option value="petrol_bike">Hybrid 2-Wheeler</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Driving License / KYC No:</label>
                <input
                  type="text"
                  required
                  placeholder="DL-142026998877"
                  value={licenseNo}
                  onChange={(e) => setLicenseNo(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>
          )}

          {/* RESTAURANT ROLE FIELDS */}
          {selectedRole === 'restaurant' && (
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                Restaurant Onboarding & FSSAI Verification
              </span>
              <div>
                <label className="text-slate-400 block mb-1">Restaurant Business Name:</label>
                <input
                  type="text"
                  required
                  placeholder="Green Eco Eats Kitchen"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">14-Digit FSSAI License Number:</label>
                <input
                  type="text"
                  required
                  placeholder="11223344556677"
                  value={fssaiLicense}
                  onChange={(e) => setFssaiLicense(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>
          )}

          {/* ADMIN ROLE FIELDS */}
          {selectedRole === 'admin' && (
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                Admin Staff Authorization
              </span>
              <div>
                <label className="text-slate-400 block mb-1">Admin Staff ID Code:</label>
                <input
                  type="text"
                  required
                  placeholder="ADM-GREEN-99"
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white outline-none focus:border-emerald-400 font-mono"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 text-sm"
          >
            <Smartphone className="w-5 h-5" />
            <span>Proceed to Mandatory SMS OTP Verification</span>
          </button>
        </form>

      </div>
    </div>
  );
};
