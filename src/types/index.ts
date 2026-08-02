export type UserRole = 'passenger' | 'rider' | 'restaurant' | 'admin';

export interface LocationPoint {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  isOtpVerified: boolean;
  greenPoints: number;
  walletBalance: number;
  avatarUrl?: string;
  // Role specific fields
  vehicleNo?: string;
  vehicleType?: 'electric_scooter' | 'electric_ev' | 'hybrid' | 'cng_auto' | 'petrol_bike';
  licenseNo?: string;
  kycVerified?: boolean;
  restaurantName?: string;
  fssaiLicense?: string;
  staffId?: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  isAvailable: boolean;
  ecoPackaging: boolean;
  prepTimeMins: number;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  totalRatings: number;
  address: string;
  lat: number;
  lng: number;
  image: string;
  isOpen: boolean;
  fssaiNumber: string;
  avgPreparationTime: number;
  ecoCertBadge: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderStatus = 'placed' | 'preparing' | 'ready_for_pickup' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface FoodOrder {
  id: string;
  restaurantId: string;
  restaurantName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryLocation: LocationPoint;
  restaurantLocation: LocationPoint;
  items: CartItem[];
  subtotal: number;
  ecoDiscount: number;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDeliveryTime: string;
  isCombinedWithRide: boolean;
  matchedRideId?: string;
}

export type RideStatus = 'requested' | 'matched' | 'ongoing' | 'completed' | 'cancelled';

export interface PassengerRide {
  id: string;
  passengerId: string;
  passengerName: string;
  passengerPhone: string;
  pickup: LocationPoint;
  dropoff: LocationPoint;
  fare: number;
  status: RideStatus;
  riderId?: string;
  riderName?: string;
  riderPhone?: string;
  vehicleNo?: string;
  vehicleType?: string;
  hasCombinedFoodDelivery: boolean;
  combinedFoodOrderId?: string;
  addedDelayMins: number;
  ecoPointsEarned: number;
  co2SavedKg: number;
  fuelSavedLitres: number;
  createdAt: string;
}

export interface SmartMatchResult {
  isFeasible: boolean;
  rejectionReason?: string;
  rideId: string;
  foodOrderId: string;
  passengerDirectDistanceKm: number;
  passengerDirectTimeMins: number;
  foodSoloDistanceKm: number;
  combinedRouteDistanceKm: number;
  routeDeviationKm: number;
  addedTimeMins: number;
  passengerInconvenienceScore: number; // 0 to 100
  fuelSavedLitres: number;
  co2SavedKg: number;
  riderExtraPayout: number;
  passengerDiscount: number;
  greenPointsEarned: number;
  waypoints: {
    type: 'passenger_pickup' | 'restaurant_pickup' | 'food_dropoff' | 'passenger_dropoff';
    name: string;
    lat: number;
    lng: number;
    eta: string;
  }[];
}

export interface EcoMetrics {
  totalFuelSavedLitres: number;
  totalCo2SavedKg: number;
  totalCombinedTrips: number;
  totalDistanceOptimizedKm: number;
  treesEquivalentSaved: number;
  activeGreenPoints: number;
}

export interface EcoBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  progress: number;
  unlockedAt?: string;
}

export interface Coupon {
  code: string;
  description: string;
  discountPercentage: number;
  maxDiscount: number;
  minOrderValue: number;
  pointsCost: number;
}
