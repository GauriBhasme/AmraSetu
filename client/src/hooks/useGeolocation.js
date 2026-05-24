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
        let errorMessage = "Unable to retrieve location.";

        switch (err.code) {
          case 1:
            errorMessage =
              "Location permission denied. Please enable location access in your browser settings.";
            break;
          case 2:
            errorMessage =
              "Location information is unavailable. Please check your device or browser settings.";
            break;
          case 3:
            errorMessage =
              "Location request timed out. Please try again later.";
            break;
          default:
            errorMessage = err.message || "An unknown error occurred while retrieving location.";
        }

        if (err.code === 1 && navigator.permissions) {
          navigator.permissions.query({ name: "geolocation" }).then((permission) => {
            if (permission.state === "denied") {
              setError(
                "Location permission is denied for this site. Open browser settings and allow location access."
              );
            } else {
              setError(errorMessage);
            }
          });
        } else {
          setError(errorMessage);
        }

        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  }, []);

  // Auto-request location on mount when secure or running locally
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const isSecureContext =
      window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    if (isSecureContext) {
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
