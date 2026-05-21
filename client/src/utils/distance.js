/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {number} lat1 - User latitude
 * @param {number} lon1 - User longitude
 * @param {number} lat2 - Office latitude
 * @param {number} lon2 - Office longitude
 * @returns {number} Distance in kilometers
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100; // Round to 2 decimal places
};

/**
 * Sort offices by distance from user location
 * @param {Array} offices - Array of office objects
 * @param {number} userLat - User latitude
 * @param {number} userLon - User longitude
 * @returns {Array} Offices sorted by distance
 */
export const sortOfficesByDistance = (offices, userLat, userLon) => {
  return offices
    .map((office) => ({
      ...office,
      distance: calculateDistance(
        userLat,
        userLon,
        parseFloat(office.latitude),
        parseFloat(office.longitude)
      ),
    }))
    .sort((a, b) => a.distance - b.distance);
};

/**
 * Filter offices within a certain radius
 * @param {Array} offices - Array of office objects with distance property
 * @param {number} radiusKm - Radius in kilometers
 * @returns {Array} Offices within radius
 */
export const filterOfficesByRadius = (offices, radiusKm = 50) => {
  return offices.filter((office) => office.distance <= radiusKm);
};

/**
 * Format distance for display
 * @param {number} distance - Distance in kilometers
 * @returns {string} Formatted distance string
 */
export const formatDistance = (distance) => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance}km`;
};

/**
 * Open Google Maps directions
 * @param {number} startLat - Starting latitude
 * @param {number} startLon - Starting longitude
 * @param {number} endLat - Destination latitude
 * @param {number} endLon - Destination longitude
 * @param {string} officeLabel - Office name for label
 */
export const openGoogleMapsDirections = (
  startLat,
  startLon,
  endLat,
  endLon,
  officeLabel = "Destination"
) => {
  const url = `https://www.google.com/maps/dir/?api=1&origin=${startLat},${startLon}&destination=${endLat},${endLon}&destination_name=${encodeURIComponent(officeLabel)}`;
  window.open(url, "_blank");
};
