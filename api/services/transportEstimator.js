// Travel Estimation Engine for AmraSetu Transport Feature
// Computes estimated fares and durations for local Amravati transit options.

/**
 * Estimates cost, duration, and details for different travel modes based on distance.
 * 
 * @param {number} distanceKm - Travel distance in kilometers.
 * @param {number} [durationMin] - Base travel duration from routing API (optional).
 * @returns {Array} List of estimated transport options.
 */
export const estimateTransport = (distanceKm, durationMin) => {
  const distance = Number(distanceKm) || 1.0;
  // If duration is not provided, estimate at a base speed of ~25 km/h
  const baseDurationMin = Number(durationMin) || Math.max(2, Math.round(distance * 2.4));

  const options = [
    {
      type: "Auto",
      icon: "🚕",
      name: "Auto Rickshaw",
      estimatedCostMin: Math.round(50 + Math.max(0, distance - 1.5) * 15),
      estimatedCostMax: Math.round(60 + Math.max(0, distance - 1.5) * 18),
      estimatedTime: Math.max(2, Math.round(baseDurationMin * 1.1)),
      distance: Number(distance.toFixed(1)),
      availability: "High (At Stands & Main Streets)",
      popularityScore: 4.6,
      verified: true,
      tag: null,
      description: "Direct personal travel. Bargaining is common."
    },
    {
      type: "Shared Auto",
      icon: "🛺",
      name: "Shared Auto (Kalli / City Ride)",
      estimatedCostMin: distance <= 3 ? 15 : (distance <= 7 ? 20 : 30),
      estimatedCostMax: distance <= 3 ? 20 : (distance <= 7 ? 25 : 35),
      estimatedTime: Math.max(3, Math.round(baseDurationMin * 1.35)),
      distance: Number(distance.toFixed(1)),
      availability: "Very High (Every 2-5 mins on main routes)",
      popularityScore: 4.9,
      verified: true,
      tag: null,
      description: "Extremely popular for local transit. Runs on fixed routes."
    },
    {
      type: "City Bus",
      icon: "🚌",
      name: "City Bus (MSRTC/Local)",
      estimatedCostMin: Math.round(10 + Math.max(0, distance - 2) * 3),
      estimatedCostMax: Math.round(15 + Math.max(0, distance - 2) * 4),
      estimatedTime: Math.max(5, Math.round(baseDurationMin * 1.5 + 5)),
      distance: Number(distance.toFixed(1)),
      availability: "Scheduled (Every 15-20 mins)",
      popularityScore: 4.1,
      verified: true,
      tag: null,
      description: "Cheapest option for long distances. Covers major routes."
    },
    {
      type: "Cab",
      icon: "🚗",
      name: "Private Cab",
      estimatedCostMin: Math.round(80 + distance * 18),
      estimatedCostMax: Math.round(100 + distance * 22),
      estimatedTime: Math.max(2, Math.round(baseDurationMin * 0.95)),
      distance: Number(distance.toFixed(1)),
      availability: "On-demand (Ola/Uber/Local services)",
      popularityScore: 3.8,
      verified: true,
      tag: null,
      description: "Comfortable, air-conditioned direct travel. Pre-booking needed."
    },
    {
      type: "Walking",
      icon: "🚶",
      name: "Walking",
      estimatedCostMin: 0,
      estimatedCostMax: 0,
      estimatedTime: Math.round(distance * 12),
      distance: Number(distance.toFixed(1)),
      availability: "Always available",
      popularityScore: 3.0,
      verified: true,
      tag: null,
      description: "Zero cost. Best for very short distances."
    }
  ];

  // Assign smart tags to modes
  
  // 1. Cheapest motorized mode
  let cheapestMotorized = null;
  let minCost = Infinity;
  options.forEach(opt => {
    if (opt.type !== "Walking" && opt.estimatedCostMin < minCost) {
      minCost = opt.estimatedCostMin;
      cheapestMotorized = opt;
    }
  });
  if (cheapestMotorized) {
    cheapestMotorized.tag = "Cheapest";
  }

  // 2. Fastest mode
  let fastestOption = null;
  let minTime = Infinity;
  options.forEach(opt => {
    if (opt.estimatedTime < minTime) {
      minTime = opt.estimatedTime;
      fastestOption = opt;
    }
  });
  if (fastestOption) {
    if (fastestOption.tag === "Cheapest") {
      fastestOption.tag = "Cheapest & Fastest";
    } else {
      fastestOption.tag = "Fastest";
    }
  }

  // 3. Recommended mode
  const recMode = distance > 2 ? "Shared Auto" : "Auto";
  const recOpt = options.find(o => o.type === recMode);
  if (recOpt && !recOpt.tag) {
    recOpt.tag = "Recommended";
  }

  return options;
};
