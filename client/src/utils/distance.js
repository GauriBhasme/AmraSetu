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

const parseLatLngFromGoogleMapsLink = (link) => {
  if (!link || typeof link !== "string") return null;

  const atMatch = link.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (atMatch) {
    return {
      lat: parseFloat(atMatch[1]),
      lng: parseFloat(atMatch[2]),
    };
  }

  const qMatch = link.match(/[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (qMatch) {
    return {
      lat: parseFloat(qMatch[1]),
      lng: parseFloat(qMatch[2]),
    };
  }

  const placeMatch = link.match(/\/place\/.*\/(-?\d+\.\d+),(-?\d+\.\d+)(?:,|\/)/);
  if (placeMatch) {
    return {
      lat: parseFloat(placeMatch[1]),
      lng: parseFloat(placeMatch[2]),
    };
  }

  return null;
};

export const getOfficeCoordinates = (office) => {
  if (!office || typeof office !== "object") {
    return null;
  }

  const keys = {
    lat: office.latitude ?? office.Latitude ?? office.lat ?? office.Lat ?? office["Latitude"] ?? office["lat"] ?? office["Lat"],
    lng: office.longitude ?? office.Longitude ?? office.lng ?? office.Lng ?? office["Longitude"] ?? office["lng"] ?? office["Lng"],
  };

  const latitude = parseFloat(keys.lat);
  const longitude = parseFloat(keys.lng);

  if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
    return { latitude, longitude };
  }

  const linkCoords = parseLatLngFromGoogleMapsLink(office["Google Maps Link"] || office.googleMapsLink || office.mapsLink || office.mapLink);
  if (linkCoords && Number.isFinite(linkCoords.lat) && Number.isFinite(linkCoords.lng)) {
    return { latitude: linkCoords.lat, longitude: linkCoords.lng };
  }

  return null;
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
    .map((office) => {
      const coords = getOfficeCoordinates(office);
      const distance = coords
        ? calculateDistance(userLat, userLon, coords.latitude, coords.longitude)
        : null;

      return {
        ...office,
        distance,
      };
    })
    .sort((a, b) => {
      if (a.distance === null) return 1;
      if (b.distance === null) return -1;
      return a.distance - b.distance;
    });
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
