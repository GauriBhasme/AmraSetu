const API_URL = import.meta.env.VITE_API_URL || "/api";

export const routeService = {
  async getDrivingRoute(userLat, userLng, officeLat, officeLng) {
    const url = `${API_URL}/geo/navigation?userLat=${encodeURIComponent(
      userLat
    )}&userLng=${encodeURIComponent(userLng)}&officeLat=${encodeURIComponent(
      officeLat
    )}&officeLng=${encodeURIComponent(officeLng)}`;

    const response = await fetch(url);
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Route API error: ${response.status} ${text}`);
    }

    const payload = await response.json();
    if (!payload || !payload.success || !payload.data) {
      throw new Error(payload?.message || "No route data returned");
    }

    const data = payload.data;

    return {
      geometry: data.geometry || [],
      distanceKm: data.distanceKm ?? null,
      distanceMeters: data.distanceMeters ?? null,
      durationMin: data.durationMin ?? null,
      durationSeconds: data.durationSeconds ?? null,
      summary: data.summary || "Driving route",
      mode: "Driving",
      raw: data,
    };
  },
};
