import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";
import { useGeolocation } from "../hooks/useGeolocation";
import { officeService } from "../services/officeService";
import { sortOfficesByDistance, filterOfficesByRadius, formatDistance, openGoogleMapsDirections } from "../utils/distance";

export default function MapPage() {
  const navigate = useNavigate();
  const { location: userLocation, loading: geoLoading, error: geoError, requestLocation } = useGeolocation();

  const [offices, setOffices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOffice, setSelectedOffice] = useState(null);
  const [filteredOffices, setFilteredOffices] = useState([]);
  const [sortBy, setSortBy] = useState("distance"); // distance, name, department
  const [radiusFilter, setRadiusFilter] = useState(50); // in km
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch offices on mount
  useEffect(() => {
    const fetchOffices = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await officeService.getAllOffices();
        setOffices(data);
        setFilteredOffices(data);
      } catch (err) {
        console.error("Error fetching offices:", err);
        setError(err.message || "Failed to load offices");
      } finally {
        setLoading(false);
      }
    };

    fetchOffices();
  }, []);

  // Apply filters and sorting whenever offices, userLocation, or settings change
  useEffect(() => {
    let filtered = [...offices];

    // Apply search filter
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

    // Calculate distances and apply sorting
    if (userLocation && userLocation.latitude && userLocation.longitude) {
      filtered = sortOfficesByDistance(
        filtered,
        userLocation.latitude,
        userLocation.longitude
      );

      // Apply radius filter
      if (radiusFilter > 0) {
        filtered = filterOfficesByRadius(filtered, radiusFilter);
      }

      // Apply custom sorting
      if (sortBy === "name") {
        filtered.sort((a, b) => (a.name || a["Office Name"] || "").localeCompare(b.name || b["Office Name"] || ""));
      } else if (sortBy === "department") {
        filtered.sort((a, b) => {
          const deptA = a.department_id || a["Department Name"] || a["Department"] || "";
          const deptB = b.department_id || b["Department Name"] || b["Department"] || "";
          return deptA.localeCompare(deptB);
        });
      }
      // else sortBy === "distance" (already sorted above)
    } else {
      // No user location, sort by name
      filtered.sort((a, b) => (a.name || a["Office Name"] || "").localeCompare(b.name || b["Office Name"] || ""));
    }

    setFilteredOffices(filtered);
  }, [offices, userLocation, sortBy, radiusFilter, searchQuery]);

  const handleOfficeSelect = (office) => {
    setSelectedOffice(office);
  };

  const handleRequestLocation = () => {
    requestLocation();
  };

  return (
    <section className="h-screen w-full bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-xl p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-orange-500"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">←</span>
              Back
            </button>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">Interactive map</p>
              <h1 className="mt-1 text-2xl md:text-3xl font-semibold tracking-tight">Explore Offices Near You</h1>
            </div>
          </div>

          {/* Controls */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="sm:col-span-2 lg:col-span-2">
              <label className="relative block">
                <span className="sr-only">Search offices</span>
                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400 dark:text-neutral-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.386a1 1 0 01-1.414 1.415l-4.386-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z" clipRule="evenodd" />
                  </svg>
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search offices by name or address"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-orange-400"
                />
              </label>
            </div>

            {/* Radius Filter */}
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
                  onChange={(e) => setRadiusFilter(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            )}

            {/* Sort By */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400 mb-1.5">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-orange-400"
              >
                {userLocation && <option value="distance">Distance</option>}
                <option value="name">Name</option>
                <option value="department">Department</option>
              </select>
            </div>
          </div>

          {/* Location Status */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {userLocation ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Location enabled • {formatDistance(0)} accuracy
              </div>
            ) : (
              <>
                <button
                  onClick={handleRequestLocation}
                  disabled={geoLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-100 border border-orange-200 px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-200 transition disabled:opacity-50 dark:bg-orange-500/10 dark:border-orange-500/30 dark:text-orange-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {geoLoading ? "Getting location..." : "Enable Location"}
                </button>
                {geoError && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Location unavailable
                  </div>
                )}
              </>
            )}
            <div className="text-sm font-semibold text-slate-600 dark:text-neutral-400">
              Showing {filteredOffices.length} of {offices.length} offices
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Map and Sidebar */}
      <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_380px]">
        {/* Map */}
        <div className="relative overflow-hidden bg-white dark:bg-neutral-900">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-50/50 dark:bg-neutral-950/50">
              <div className="text-center">
                <div className="mb-3 text-lg font-semibold">Loading map...</div>
              </div>
            </div>
          ) : error ? (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-50/50 dark:bg-neutral-950/50">
              <div className="text-center text-red-600">
                <div className="mb-3 text-lg font-semibold">Unable to load offices</div>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          ) : (
            <MapView
              offices={filteredOffices}
              userLocation={userLocation}
              selectedOffice={selectedOffice}
              onOfficeSelect={handleOfficeSelect}
              showUserLocation={true}
              showRadius={userLocation !== null}
              radiusKm={radiusFilter}
              zoom={userLocation ? 14 : 5}
            />
          )}
        </div>

        {/* Sidebar - Office Details */}
        <div className="hidden lg:flex flex-col border-l border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-y-auto">
          {selectedOffice ? (
            <div className="p-4 space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {selectedOffice.name || selectedOffice["Office Name"] || "Unnamed Office"}
                </h2>
                <p className="text-sm text-slate-600 dark:text-neutral-400 mt-1">
                  {selectedOffice.address || selectedOffice["Address"] || "Address not available"}
                </p>
              </div>

              {userLocation && selectedOffice.distance !== undefined && (
                <div className="rounded-lg bg-orange-50 dark:bg-orange-500/10 p-3 border border-orange-200 dark:border-orange-500/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-300">Distance</p>
                      <p className="text-xl font-bold text-orange-900 dark:text-orange-100">{formatDistance(selectedOffice.distance)}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3 text-sm">
                {(selectedOffice.contact_phone || selectedOffice["Contact Number"]) && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400">Contact Number</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {selectedOffice.contact_phone || selectedOffice["Contact Number"]}
                    </p>
                  </div>
                )}

                {(selectedOffice["Working Hours"] || selectedOffice.timings) && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400">Working Hours</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                      {selectedOffice["Working Hours"] || selectedOffice.timings}
                    </p>
                  </div>
                )}

                {selectedOffice["Services Provided"] && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400">Services Provided</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white leading-relaxed line-clamp-4" title={selectedOffice["Services Provided"]}>
                      {selectedOffice["Services Provided"]}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  const officeName = selectedOffice["Office Name"] || selectedOffice.name || "";
                  navigate(`/offices?search=${encodeURIComponent(officeName)}&highlight=${selectedOffice.id}`);
                }}
                className="w-full rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 text-sm font-semibold text-slate-755 dark:text-neutral-200 hover:border-orange-500 hover:text-orange-600 transition"
              >
                View in Government Directory
              </button>

              <button
                onClick={() => {
                  const latVal = selectedOffice.latitude;
                  const lngVal = selectedOffice.longitude;
                  if (userLocation && latVal && lngVal) {
                    openGoogleMapsDirections(
                      userLocation.latitude,
                      userLocation.longitude,
                      latVal,
                      lngVal,
                      selectedOffice.name || selectedOffice["Office Name"]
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
              <p className="text-sm">Click on a marker to view office details</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
