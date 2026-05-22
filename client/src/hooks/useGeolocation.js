import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook for browser geolocation
 * @returns {Object} Location state and methods
 */
export const useGeolocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestLocation = useCallback(() => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setLocation({
          latitude,
          longitude,
          accuracy,
          timestamp: new Date(),
        });
        setLoading(false);
      },
      (err) => {
        let errorMessage = "Unable to retrieve location";

        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMessage =
              "Location permission denied. Please enable location access in your browser settings.";
            break;
          case err.POSITION_UNAVAILABLE:
            errorMessage =
              "Location information is unavailable. Please check your device settings.";
            break;
          case err.TIMEOUT:
            errorMessage =
              "Location request timed out. Please try again later.";
            break;
          default:
            errorMessage = err.message || "An unknown error occurred";
        }

        setError(errorMessage);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  // Auto-request location on mount (if in browser context)
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.protocol === "https:") {
      requestLocation();
    }
  }, [requestLocation]);

  const clearLocation = useCallback(() => {
    setLocation(null);
    setError(null);
  }, []);

  return {
    location,
    loading,
    error,
    requestLocation,
    clearLocation,
    hasPermission: location !== null,
  };
};
