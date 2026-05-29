import { calculateTransportOptions } from "../controller/transportController.js";

async function test() {
  console.log("=== Testing AmraSetu Transport Search Engine ===");
  
  try {
    const results = await calculateTransportOptions({
      from: "Rajapeth",
      to: "Rajkamal"
    });
    
    console.log("SUCCESS!");
    console.log(`Route: ${results.from} -> ${results.to}`);
    console.log(`Calculated Distance: ${results.distanceKm} km`);
    console.log(`Base Travel Time: ${results.durationMin} mins`);
    console.log("\nTransport Options:");
    results.options.forEach(opt => {
      console.log(`- [${opt.tag || "Option"}] ${opt.icon} ${opt.type}: ₹${opt.estimatedCostMin}-${opt.estimatedCostMax} | ${opt.estimatedTime}m`);
    });
    
    console.log("\nNearby Transit Hubs:");
    results.nearbyTransit.forEach(hub => {
      console.log(`- ${hub.name} (${hub.type}): ${hub.distanceKm} km away`);
    });
    
    console.log("\nContextual Advice:");
    results.contextualTips.forEach(tip => console.log(`- ${tip}`));
    
  } catch (err) {
    console.error("Test failed with error:", err.message);
  }
}

test();
