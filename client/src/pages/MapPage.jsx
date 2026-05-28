import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";
import { useGeolocation } from "../hooks/useGeolocation";
import { officeService } from "../services/officeService";
import { routeService } from "../services/routeService";
import {
  sortOfficesByDistance,
  filterOfficesByRadius,
  formatDistance,
  openGoogleMapsDirections,
  getOfficeCoordinates,
} from "../utils/distance";

export default function MapPage() {
  const navigate = useNavigate();

  const {
    location: userLocation,
    loading: geoLoading,
    error: geoError,
    requestLocation,
  } = useGeolocation();

  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedOffice, setSelectedOffice] = useState(null);
  const [filteredOffices, setFilteredOffices] = useState([]);

  const [routeInfo, setRouteInfo] = useState(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState(null);

  const [sortBy, setSortBy] = useState("distance");
  const [radiusFilter, setRadiusFilter] = useState(50);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedOfficeCoords = selectedOffice
    ? getOfficeCoordinates(selectedOffice)
    : null;

  // Fetch offices
  useEffect(() => {
    const fetchOffices = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await officeService.getAllOffices();

        setOffices(data || []);
        setFilteredOffices(data || []);
      } catch (err) {
        console.error("Error fetching offices:", err);
        setError(err.message || "Failed to load offices");
      } finally {
        setLoading(false);
      }
    };

    fetchOffices();
  }, []);

  // Filtering + sorting
  useEffect(() => {
    let filtered = [...offices];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      filtered = filtered.filter((office) => {
        const searchableText = `
          ${office.name || office["Office Name"] || ""}
          ${office.address || office["Address"] || ""}
          ${office.city || office["City"] || ""}
        `.toLowerCase();

        return searchableText.includes(query);
      });
    }

    // Distance sorting
    if (
      userLocation &&
      userLocation.latitude &&
      userLocation.longitude
    ) {
      filtered = sortOfficesByDistance(
        filtered,
        userLocation.latitude,
        userLocation.longitude
      );

      // Radius
      if (radiusFilter > 0) {
        filtered = filterOfficesByRadius(
          filtered,
          radiusFilter
        );
      }

      // Sort options
      if (sortBy === "name") {
        filtered.sort((a, b) =>
          (
            a.name ||
            a["Office Name"] ||
            ""
          ).localeCompare(
            b.name ||
              b["Office Name"] ||
              ""
          )
        );
      } else if (sortBy === "department") {
        filtered.sort((a, b) => {
          const deptA =
            a.department_id ||
            a["Department Name"] ||
            a["Department"] ||
            "";

          const deptB =
            b.department_id ||
            b["Department Name"] ||
            b["Department"] ||
            "";

          return deptA.localeCompare(deptB);
        });
      }
    } else {
      filtered.sort((a, b) =>
        (
          a.name ||
          a["Office Name"] ||
          ""
        ).localeCompare(
          b.name ||
            b["Office Name"] ||
            ""
        )
      );
    }

    setFilteredOffices(filtered);
  }, [
    offices,
    userLocation,
    sortBy,
    radiusFilter,
    searchQuery,
  ]);

  const handleOfficeSelect = (office) => {
    setSelectedOffice(office);

    if (!userLocation && !geoLoading) {
      requestLocation();
    }
  };

  const handleRequestLocation = () => {
    requestLocation();
  };

  // Route fetch
  useEffect(() => {
    const fetchRoute = async () => {
      if (!selectedOffice || !userLocation) {
        setRouteInfo(null);
        setRouteError(null);
        return;
      }

      const officeCoords =
        getOfficeCoordinates(selectedOffice);

      if (!officeCoords) {
        setRouteInfo(null);
        setRouteError(
          "Office coordinates are missing or invalid."
        );
        return;
      }

      setRouteLoading(true);
      setRouteError(null);

      try {
        const route =
          await routeService.getDrivingRoute(
            Number(userLocation.latitude),
            Number(userLocation.longitude),
            Number(officeCoords.latitude),
            Number(officeCoords.longitude)
          );

        setRouteInfo(route);
      } catch (err) {
        console.error("Route fetch failed:", err);

        setRouteInfo(null);

        setRouteError(
          err.message ||
            "Unable to calculate route."
        );
      } finally {
        setRouteLoading(false);
      }
    };

    fetchRoute();
  }, [selectedOffice, userLocation]);

  return (
    <section className="h-screen w-full bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Top */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">
                ←
              </span>
              Back
            </button>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
                Interactive map
              </p>

              <h1 className="mt-1 text-2xl md:text-3xl font-semibold tracking-tight">
                Explore Offices Near You
              </h1>
            </div>
          </div>

          {/* Controls */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="sm:col-span-2 lg:col-span-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                placeholder="Search offices by name or address"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 px-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
              />
            </div>

            {/* Radius */}
            {userLocation && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400 mb-1.5">
                  Radius ({radiusFilter}km)
                </label>

                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={radiusFilter}
                  onChange={(e) =>
                    setRadiusFilter(
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full"
                />
              </div>
            )}

            {/* Sort */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400 mb-1.5">
                Sort by
              </label>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
              >
                {userLocation && (
                  <option value="distance">
                    Distance
                  </option>
                )}

                <option value="name">
                  Name
                </option>

                <option value="department">
                  Department
                </option>
              </select>
            </div>
          </div>

          {/* Status */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {userLocation ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-4 py-2 text-sm font-semibold text-green-700">
                Location enabled
              </div>
            ) : (
              <button
                onClick={handleRequestLocation}
                disabled={geoLoading}
                className="inline-flex items-center gap-2 rounded-full bg-orange-100 border border-orange-200 px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-200 transition disabled:opacity-50"
              >
                {geoLoading
                  ? "Getting location..."
                  : "Enable Location"}
              </button>
            )}

            <div className="text-sm font-semibold text-slate-600 dark:text-neutral-400">
              Showing {filteredOffices.length} of{" "}
              {offices.length} offices
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_380px]">
        {/* Map */}
        <div className="relative overflow-hidden bg-white dark:bg-neutral-900">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              Loading map...
            </div>
          ) : error ? (
            <div className="absolute inset-0 flex items-center justify-center text-red-600">
              {error}
            </div>
          ) : (
            <MapView
              offices={filteredOffices}
              userLocation={userLocation}
              selectedOffice={selectedOffice}
              onOfficeSelect={handleOfficeSelect}
              routeCoordinates={routeInfo?.geometry}
              showUserLocation={true}
              showRadius={userLocation !== null}
              radiusKm={radiusFilter}
              zoom={userLocation ? 14 : 5}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="hidden lg:flex flex-col border-l border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-y-auto">
          {selectedOffice ? (
            <div className="p-4 space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {selectedOffice.name ||
                    selectedOffice[
                      "Office Name"
                    ] ||
                    "Unnamed Office"}
                </h2>

                <p className="text-sm text-slate-600 dark:text-neutral-400 mt-1">
                  {selectedOffice.address ||
                    selectedOffice[
                      "Address"
                    ] ||
                    "Address not available"}
                </p>
              </div>

              {/* Distance */}
              {userLocation &&
                selectedOffice.distance !==
                  undefined && (
                  <div className="rounded-lg bg-orange-50 dark:bg-orange-500/10 p-3 border border-orange-200 dark:border-orange-500/30">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-300">
                      Distance
                    </p>

                    <p className="text-xl font-bold text-orange-900 dark:text-orange-100">
                      {formatDistance(
                        selectedOffice.distance
                      )}
                    </p>
                  </div>
                )}

              {/* Route */}
              <div className="rounded-lg bg-slate-50 dark:bg-neutral-900 p-3 border border-slate-200 dark:border-neutral-700">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-500">
                      ETA
                    </p>

                    <p className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                      {routeLoading
                        ? "Fetching..."
                        : routeInfo?.durationMin
                        ? `${routeInfo.durationMin} min`
                        : "Not available"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-500">
                      Mode
                    </p>

                    <p className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                      {routeInfo?.mode ||
                        "Driving"}
                    </p>
                  </div>
                </div>

                {routeError && (
                  <div className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-700">
                    {routeError}
                  </div>
                )}
              </div>

              {/* Actions */}
              <button
                onClick={() => {
                  const officeName =
                    selectedOffice[
                      "Office Name"
                    ] ||
                    selectedOffice.name ||
                    "";

                  navigate(
                    `/offices?search=${encodeURIComponent(
                      officeName
                    )}&highlight=${
                      selectedOffice.id
                    }`
                  );
                }}
                className="w-full rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-neutral-200 hover:border-orange-500 hover:text-orange-600 transition"
              >
                View in Government Directory
              </button>

              <button
                onClick={() => {
                  if (
                    userLocation &&
                    selectedOfficeCoords
                  ) {
                    openGoogleMapsDirections(
                      userLocation.latitude,
                      userLocation.longitude,
                      selectedOfficeCoords.latitude,
                      selectedOfficeCoords.longitude,
                      selectedOffice[
                        "Office Name"
                      ] ||
                        selectedOffice.name
                    );
                  }
                }}
                className="w-full rounded-lg bg-orange-600 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-700 transition"
              >
                Get Directions
              </button>
            </div>
          ) : (
            <div className="p-4 text-center text-slate-500 dark:text-neutral-400">
              <p className="text-sm">
                Click on a marker to view
                office details
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}