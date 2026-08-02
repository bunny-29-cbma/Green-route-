import type { LocationPoint, PassengerRide, FoodOrder, SmartMatchResult } from '../types';

/**
 * Haversine formula to compute geographical distance in KM between two lat/lng coordinates
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

/**
 * Estimate travel time in minutes based on distance and average urban speed (approx 25 km/h)
 */
export function estimateTravelTimeMins(distanceKm: number, avgSpeedKmh = 25): number {
  const timeHours = distanceKm / avgSpeedKmh;
  const timeMins = Math.round(timeHours * 60);
  return Math.max(timeMins, 1);
}

/**
 * GREENROUTE PROPRIETARY SMART MATCHING ENGINE
 * Evaluates whether an active passenger ride can seamlessly absorb a food delivery
 */
export function evaluateSmartMatch(
  ride: PassengerRide,
  foodOrder: FoodOrder,
  maxAllowedPassengerDelayMins: number = 6.0
): SmartMatchResult {
  // 1. Direct Passenger Route (P_start -> P_end)
  const pStart = ride.pickup;
  const pEnd = ride.dropoff;
  const passengerDirectDist = calculateHaversineDistance(
    pStart.lat,
    pStart.lng,
    pEnd.lat,
    pEnd.lng
  );
  const passengerDirectTime = estimateTravelTimeMins(passengerDirectDist);

  // 2. Solo Food Delivery Route (Rest -> Customer)
  const rest = foodOrder.restaurantLocation;
  const cust = foodOrder.deliveryLocation;
  const foodSoloDist = calculateHaversineDistance(
    rest.lat,
    rest.lng,
    cust.lat,
    cust.lng
  );

  // 3. Combined Route Trajectory:
  // P_start -> Restaurant Pickup -> Food Dropoff -> Passenger Dropoff
  const distPToRest = calculateHaversineDistance(pStart.lat, pStart.lng, rest.lat, rest.lng);
  const distRestToCust = calculateHaversineDistance(rest.lat, rest.lng, cust.lat, cust.lng);
  const distCustToPEnd = calculateHaversineDistance(cust.lat, cust.lng, pEnd.lat, pEnd.lng);

  const combinedRouteDist = Math.round((distPToRest + distRestToCust + distCustToPEnd) * 100) / 100;

  // 4. Route Deviation & Added Delay
  const routeDeviationKm = Math.max(0, Math.round((combinedRouteDist - passengerDirectDist) * 100) / 100);
  
  // Added time includes detour travel time + 2 minutes quick food hand-off buffer
  const detourTravelTimeMins = estimateTravelTimeMins(routeDeviationKm);
  const addedTimeMins = detourTravelTimeMins + 2;

  // 5. Inconvenience Score (0% = no impact, 100% = max threshold reached)
  const inconvenienceScore = Math.min(
    100,
    Math.round((addedTimeMins / maxAllowedPassengerDelayMins) * 100)
  );

  // 6. Sustainability Calculations
  // Total Distance if done separately = Passenger Direct + Solo Food Delivery
  const totalSeparateDist = passengerDirectDist + foodSoloDist;
  const distanceSavedKm = Math.max(0, Math.round((totalSeparateDist - combinedRouteDist) * 100) / 100);

  // Fuel saved assuming average 0.08 Litres per km for 2-wheeler / light vehicle
  const fuelSavedLitres = Math.round(distanceSavedKm * 0.08 * 100) / 100;

  // CO2 saved: 1 Litre of fuel = ~2.31 kg CO2 emissions
  const co2SavedKg = Math.round(fuelSavedLitres * 2.31 * 100) / 100;

  // Financial Incentives
  const riderExtraPayout = Math.round(foodSoloDist * 18 + 20); // Bonus payout for rider
  const passengerDiscount = Math.round(passengerDirectDist * 3.5); // Fare discount for accepting eco-share (+ ₹15-30)
  const greenPointsEarned = Math.round(co2SavedKg * 40 + 15);

  // 7. Feasibility Evaluation
  let isFeasible = true;
  let rejectionReason: string | undefined = undefined;

  if (addedTimeMins > maxAllowedPassengerDelayMins) {
    isFeasible = false;
    rejectionReason = `Exceeds max passenger delay limit (${addedTimeMins} mins > ${maxAllowedPassengerDelayMins} mins limit)`;
  } else if (distPToRest > 4.5) {
    isFeasible = false;
    rejectionReason = `Restaurant is too far from current rider position (${distPToRest} km)`;
  } else if (inconvenienceScore > 90) {
    isFeasible = false;
    rejectionReason = `Passenger Inconvenience score too high (${inconvenienceScore}%)`;
  }

  // Waypoints timeline
  const waypoints = [
    {
      type: 'passenger_pickup' as const,
      name: pStart.name,
      lat: pStart.lat,
      lng: pStart.lng,
      eta: '0 mins',
    },
    {
      type: 'restaurant_pickup' as const,
      name: rest.name,
      lat: rest.lat,
      lng: rest.lng,
      eta: `+${estimateTravelTimeMins(distPToRest)} mins`,
    },
    {
      type: 'food_dropoff' as const,
      name: cust.name,
      lat: cust.lat,
      lng: cust.lng,
      eta: `+${estimateTravelTimeMins(distPToRest + distRestToCust)} mins`,
    },
    {
      type: 'passenger_dropoff' as const,
      name: pEnd.name,
      lat: pEnd.lat,
      lng: pEnd.lng,
      eta: `+${passengerDirectTime + addedTimeMins} mins`,
    },
  ];

  return {
    isFeasible,
    rejectionReason,
    rideId: ride.id,
    foodOrderId: foodOrder.id,
    passengerDirectDistanceKm: passengerDirectDist,
    passengerDirectTimeMins: passengerDirectTime,
    foodSoloDistanceKm: foodSoloDist,
    combinedRouteDistanceKm: combinedRouteDist,
    routeDeviationKm,
    addedTimeMins,
    passengerInconvenienceScore: inconvenienceScore,
    fuelSavedLitres,
    co2SavedKg,
    riderExtraPayout,
    passengerDiscount,
    greenPointsEarned,
    waypoints,
  };
}

/**
 * Dijkstra / A* Path Node Graph Simulator
 */
export interface PathGraphNode {
  id: string;
  label: string;
  lat: number;
  lng: number;
  type: 'hub' | 'pickup' | 'dropoff' | 'restaurant';
}

export interface PathGraphEdge {
  from: string;
  to: string;
  weightKm: number;
  weightTimeMins: number;
}

export function generateDijkstraGraph(): { nodes: PathGraphNode[]; edges: PathGraphEdge[] } {
  const nodes: PathGraphNode[] = [
    { id: 'A', label: 'Tech Park (Rider/Passenger Start)', lat: 12.9716, lng: 77.5946, type: 'pickup' },
    { id: 'B', label: 'Green Eco Eats (Restaurant)', lat: 12.9780, lng: 77.6010, type: 'restaurant' },
    { id: 'C', label: 'Residential Hub (Food Customer)', lat: 12.9840, lng: 77.6080, type: 'dropoff' },
    { id: 'D', label: 'Metro Station (Passenger Dropoff)', lat: 12.9900, lng: 77.6150, type: 'dropoff' },
    { id: 'E', label: 'Central Bypass Road', lat: 12.9750, lng: 77.6050, type: 'hub' },
  ];

  const edges: PathGraphEdge[] = [
    { from: 'A', to: 'B', weightKm: 1.2, weightTimeMins: 3 },
    { from: 'B', to: 'C', weightKm: 1.5, weightTimeMins: 4 },
    { from: 'C', to: 'D', weightKm: 1.8, weightTimeMins: 4 },
    { from: 'A', to: 'E', weightKm: 2.1, weightTimeMins: 5 },
    { from: 'E', to: 'D', weightKm: 2.4, weightTimeMins: 6 },
    { from: 'A', to: 'D', weightKm: 4.2, weightTimeMins: 10 },
  ];

  return { nodes, edges };
}
