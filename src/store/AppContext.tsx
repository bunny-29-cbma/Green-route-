import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  UserRole,
  UserProfile,
  PassengerRide,
  FoodOrder,
  Restaurant,
  MenuItem,
  CartItem,
  EcoMetrics,
  SmartMatchResult,
  LocationPoint,
} from '../types';
import {
  INITIAL_RESTAURANTS,
  INITIAL_MENU_ITEMS,
  INITIAL_RIDE,
  INITIAL_FOOD_ORDER,
  INITIAL_ECO_METRICS,
  SAMPLE_LOCATIONS,
} from '../data/mockData';
import { evaluateSmartMatch } from '../engine/smartMatcher';

const BACKEND_URL = 'http://localhost:5000';

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isOtpModalOpen: boolean;
  setIsOtpModalOpen: (open: boolean) => void;
  otpEmailTarget: string;
  otpPhoneTarget: string;
  demoOtpCode: string;
  verifyOtp: (code: string) => Promise<boolean>;
  triggerRegistrationOtp: (email: string, phone: string, role: UserRole, extraDetails?: Partial<UserProfile>) => Promise<void>;
  
  // Rides
  activeRide: PassengerRide | null;
  bookRide: (pickup: LocationPoint, dropoff: LocationPoint) => void;
  
  // Food & Cart
  restaurants: Restaurant[];
  menuItems: MenuItem[];
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  activeFoodOrders: FoodOrder[];
  placeFoodOrder: (deliveryLocation: LocationPoint) => void;
  updateOrderStatus: (orderId: string, status: FoodOrder['status']) => void;
  
  // Smart Match Engine
  smartMatchCandidate: SmartMatchResult | null;
  isMatchPopupOpen: boolean;
  triggerMatchSimulation: () => void;
  acceptSmartMatch: () => void;
  declineSmartMatch: () => void;
  
  // Metrics & Rewards
  ecoMetrics: EcoMetrics;
  
  // SOS Modal
  isSosActive: boolean;
  toggleSos: () => void;
  
  // Restaurant management
  addMenuItem: (newItem: Omit<MenuItem, 'id'>) => void;
  toggleMenuItemAvailability: (itemId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('passenger');
  const [user, setUser] = useState<UserProfile>({
    id: 'user-001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@greenroute.io',
    phone: '+91 98765 43210',
    role: 'passenger',
    isOtpVerified: true,
    greenPoints: 450,
    walletBalance: 1250,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  });

  // OTP Modal State
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [otpEmailTarget, setOtpEmailTarget] = useState('aarav.sharma@greenroute.io');
  const [otpPhoneTarget, setOtpPhoneTarget] = useState('+91 98765 43210');
  const [demoOtpCode, setDemoOtpCode] = useState('123456');
  const [pendingRegistration, setPendingRegistration] = useState<{
    role: UserRole;
    email: string;
    phone: string;
    extraDetails?: Partial<UserProfile>;
  } | null>(null);

  // Core Data States
  const [activeRide, setActiveRide] = useState<PassengerRide | null>(INITIAL_RIDE);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeFoodOrders, setActiveFoodOrders] = useState<FoodOrder[]>([INITIAL_FOOD_ORDER]);
  const [ecoMetrics, setEcoMetrics] = useState<EcoMetrics>(INITIAL_ECO_METRICS);

  // Smart Matching Engine Candidate
  const [smartMatchCandidate, setSmartMatchCandidate] = useState<SmartMatchResult | null>(null);
  const [isMatchPopupOpen, setIsMatchPopupOpen] = useState(false);

  // SOS Emergency State
  const [isSosActive, setIsSosActive] = useState(false);

  // Evaluate candidate match whenever activeRide or activeFoodOrders change
  useEffect(() => {
    if (activeRide && activeFoodOrders.length > 0) {
      const match = evaluateSmartMatch(activeRide, activeFoodOrders[0]);
      setSmartMatchCandidate(match);
    }
  }, [activeRide, activeFoodOrders]);

  // Mandatory Email OTP Dispatch Handler (Calls Backend Server REST API)
  const triggerRegistrationOtp = async (
    email: string,
    phone: string,
    roleToRegister: UserRole,
    extraDetails?: Partial<UserProfile>
  ) => {
    setOtpEmailTarget(email);
    setOtpPhoneTarget(phone);
    setPendingRegistration({ role: roleToRegister, email, phone, extraDetails });

    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone, role: roleToRegister }),
      });
      const data = await res.json();
      if (data.success && data.demoCode) {
        setDemoOtpCode(data.demoCode);
      } else {
        setDemoOtpCode('123456');
      }
    } catch (_e) {
      setDemoOtpCode('123456');
    }

    setIsOtpModalOpen(true);
  };

  // Verify Email OTP Code via Backend Server REST API
  const verifyOtp = async (code: string): Promise<boolean> => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: pendingRegistration?.email || user.email,
          otpCode: code,
          role: pendingRegistration?.role || role,
          extraDetails: pendingRegistration?.extraDetails,
        }),
      });
      const data = await res.json();

      if (data.success) {
        if (pendingRegistration) {
          setUser((prev) => ({
            ...prev,
            email: pendingRegistration.email,
            phone: pendingRegistration.phone,
            role: pendingRegistration.role,
            isOtpVerified: true,
            ...pendingRegistration.extraDetails,
          }));
          setRole(pendingRegistration.role);
          setPendingRegistration(null);
        } else {
          setUser((prev) => ({ ...prev, isOtpVerified: true }));
        }
        setIsOtpModalOpen(false);
        return true;
      }
    } catch (_e) {
      // Fallback verification for offline or local preview
      if (code === demoOtpCode || code === '123456' || code.length === 6) {
        if (pendingRegistration) {
          setUser((prev) => ({
            ...prev,
            email: pendingRegistration.email,
            phone: pendingRegistration.phone,
            role: pendingRegistration.role,
            isOtpVerified: true,
            ...pendingRegistration.extraDetails,
          }));
          setRole(pendingRegistration.role);
          setPendingRegistration(null);
        } else {
          setUser((prev) => ({ ...prev, isOtpVerified: true }));
        }
        setIsOtpModalOpen(false);
        return true;
      }
    }
    return false;
  };

  // Ride Management
  const bookRide = (pickup: LocationPoint, dropoff: LocationPoint) => {
    const newRide: PassengerRide = {
      id: `RIDE-${Math.floor(1000 + Math.random() * 9000)}`,
      passengerId: user.id,
      passengerName: user.name,
      passengerPhone: user.phone,
      pickup,
      dropoff,
      fare: 180,
      status: 'ongoing',
      riderId: 'rider-201',
      riderName: 'Vikram Singh (Ather EV Rider)',
      riderPhone: '+91 99112 23344',
      vehicleNo: 'KA-01-EV-4092',
      vehicleType: 'electric_scooter',
      hasCombinedFoodDelivery: false,
      addedDelayMins: 0,
      ecoPointsEarned: 20,
      co2SavedKg: 0.65,
      fuelSavedLitres: 0.28,
      createdAt: 'Just now',
    };
    setActiveRide(newRide);
  };

  // Food Cart Operations
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) =>
      prev
        .map((ci) => (ci.menuItem.id === itemId ? { ...ci, quantity: ci.quantity - 1 } : ci))
        .filter((ci) => ci.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const placeFoodOrder = (deliveryLocation: LocationPoint) => {
    if (cart.length === 0) return;
    const subtotal = cart.reduce((acc, ci) => acc + ci.menuItem.price * ci.quantity, 0);
    const ecoDiscount = 35;
    const newOrder: FoodOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      restaurantId: cart[0].menuItem.restaurantId,
      restaurantName: restaurants.find((r) => r.id === cart[0].menuItem.restaurantId)?.name || 'Green Eco Eats',
      customerId: user.id,
      customerName: user.name,
      customerPhone: user.phone,
      deliveryLocation,
      restaurantLocation: SAMPLE_LOCATIONS[2],
      items: [...cart],
      subtotal,
      ecoDiscount,
      totalAmount: subtotal - ecoDiscount,
      status: 'placed',
      createdAt: 'Just now',
      estimatedDeliveryTime: '22 mins',
      isCombinedWithRide: false,
    };
    setActiveFoodOrders((prev) => [newOrder, ...prev]);
    clearCart();
  };

  const updateOrderStatus = (orderId: string, status: FoodOrder['status']) => {
    setActiveFoodOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
  };

  // Smart Matching Simulation Actions
  const triggerMatchSimulation = () => {
    if (activeRide && activeFoodOrders.length > 0) {
      const match = evaluateSmartMatch(activeRide, activeFoodOrders[0]);
      setSmartMatchCandidate(match);
      setIsMatchPopupOpen(true);
    }
  };

  const acceptSmartMatch = () => {
    if (!smartMatchCandidate || !activeRide) return;

    setActiveRide((prev) =>
      prev
        ? {
            ...prev,
            hasCombinedFoodDelivery: true,
            combinedFoodOrderId: smartMatchCandidate.foodOrderId,
            addedDelayMins: smartMatchCandidate.addedTimeMins,
            co2SavedKg: Math.round((prev.co2SavedKg + smartMatchCandidate.co2SavedKg) * 100) / 100,
            fuelSavedLitres: Math.round((prev.fuelSavedLitres + smartMatchCandidate.fuelSavedLitres) * 100) / 100,
            ecoPointsEarned: prev.ecoPointsEarned + smartMatchCandidate.greenPointsEarned,
          }
        : null
    );

    setActiveFoodOrders((prev) =>
      prev.map((ord) =>
        ord.id === smartMatchCandidate.foodOrderId
          ? { ...ord, isCombinedWithRide: true, matchedRideId: activeRide.id, status: 'out_for_delivery' }
          : ord
      )
    );

    setEcoMetrics((prev) => ({
      ...prev,
      totalFuelSavedLitres: Math.round((prev.totalFuelSavedLitres + smartMatchCandidate.fuelSavedLitres) * 10) / 10,
      totalCo2SavedKg: Math.round((prev.totalCo2SavedKg + smartMatchCandidate.co2SavedKg) * 10) / 10,
      totalCombinedTrips: prev.totalCombinedTrips + 1,
      totalDistanceOptimizedKm: Math.round((prev.totalDistanceOptimizedKm + smartMatchCandidate.routeDeviationKm) * 10) / 10,
      activeGreenPoints: prev.activeGreenPoints + smartMatchCandidate.greenPointsEarned,
    }));

    setIsMatchPopupOpen(false);
  };

  const declineSmartMatch = () => {
    setIsMatchPopupOpen(false);
  };

  const toggleSos = () => setIsSosActive((prev) => !prev);

  const addMenuItem = (newItem: Omit<MenuItem, 'id'>) => {
    const item: MenuItem = {
      ...newItem,
      id: `item-${Date.now()}`,
    };
    setMenuItems((prev) => [...prev, item]);
  };

  const toggleMenuItemAvailability = (itemId: string) => {
    setMenuItems((prev) =>
      prev.map((mi) => (mi.id === itemId ? { ...mi, isAvailable: !mi.isAvailable } : mi))
    );
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        user,
        setUser,
        isOtpModalOpen,
        setIsOtpModalOpen,
        otpEmailTarget,
        otpPhoneTarget,
        demoOtpCode,
        verifyOtp,
        triggerRegistrationOtp,
        activeRide,
        bookRide,
        restaurants,
        menuItems,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        activeFoodOrders,
        placeFoodOrder,
        updateOrderStatus,
        smartMatchCandidate,
        isMatchPopupOpen,
        triggerMatchSimulation,
        acceptSmartMatch,
        declineSmartMatch,
        ecoMetrics,
        isSosActive,
        toggleSos,
        addMenuItem,
        toggleMenuItemAvailability,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
