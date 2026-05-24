import React, { useEffect, useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import OfficeCard from "../components/OfficeCard";
import OfficeDetailModal from "../components/OfficeDetailModal";
import { useGeolocation } from "../hooks/useGeolocation";
import {
  sortOfficesByDistance,
  filterOfficesByRadius,
} from "../utils/distance";

const QUICK_CATEGORIES = [
  "All",
  "Health",
  "Education",
  "Agriculture",
  "Women Welfare",
  "Social Welfare",
  "Revenue",
];

const QUICK_CATEGORY_FILTER_KEYS = {
  All: "All",
  Health: "health",
  Education: "education",
  Agriculture: "agriculture",
  "Women Welfare": "women",
  "Social Welfare": "social",
  Revenue: "revenue",
};

export default function OfficesPage() {
  const API_URL = import.meta.env.VITE_API_URL || "/api";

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

  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [highlightOfficeId, setHighlightOfficeId] = useState(null);

  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showNearMe, setShowNearMe] = useState(false);
  const [nearbyRadius, setNearbyRadius] = useState(25);

  const [activeOfficeDetail, setActiveOfficeDetail] = useState(null);

  useEffect(() => {
    const searchVal = searchParams.get("search");
    const highlightVal = searchParams.get("highlight");

    if (searchVal) {
      setSearchQuery(searchVal);
    }

    if (highlightVal) {
      setHighlightOfficeId(highlightVal);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchOffices = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_URL}/offices`);
        const data = await response.json();

        setOffices(data?.data || []);
      } catch (err) {
        console.error("Offices fetch error:", err);
        setError(err.message || "Failed to load offices");
      } finally {
        setLoading(false);
      }
    };

    fetchOffices();
  }, [API_URL]);

  const filteredOffices = useMemo(() => {
    const searchQueryLower = searchQuery.trim().toLowerCase();

    const departmentSearchKey =
      QUICK_CATEGORY_FILTER_KEYS[departmentFilter] ||
      departmentFilter;

    let filtered = offices.filter((office) => {
      const officeName = office["Office Name"] || office.name || "";

      const department =
        office["Department"] ||
        office["Department Name"] ||
        office["Assigned Category"] ||
        "";

      const address = office["Address"] || office.address || "";

      const services = office["Services Provided"] || "";

      const searchableText =
        `${officeName} ${department} ${address} ${services}`.toLowerCase();

      const matchesSearch =
        searchableText.includes(searchQueryLower);

      const matchesDepartment =
        departmentFilter === "All" ||
        department
          .toLowerCase()
          .includes(departmentSearchKey.toLowerCase());

      return matchesSearch && matchesDepartment;
    });

    if (
      showNearMe &&
      userLocation &&
      userLocation.latitude &&
      userLocation.longitude
    ) {
      filtered = sortOfficesByDistance(
        filtered,
        userLocation.latitude,
        userLocation.longitude
      );

      filtered = filterOfficesByRadius(filtered, nearbyRadius);
    }

    return filtered;
  }, [
    offices,
    searchQuery,
    departmentFilter,
    showNearMe,
    userLocation,
    nearbyRadius,
  ]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setDepartmentFilter("All");
    setShowNearMe(false);
    setHighlightOfficeId(null);
  };

  const handleToggleNearMe = () => {
    if (!showNearMe && !userLocation && !geoError) {
      requestLocation();
    }

    setShowNearMe((prev) => !prev);
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="rounded-[32px] border border-slate-200/80 bg-white/95 p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/90">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
                Government directory
              </p>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
                Official Offices & Public Services
              </h1>

              <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">
                Explore departments, service hubs and contact centers with
                instant search, filters and premium directory cards.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 shadow-inner dark:bg-neutral-900 dark:text-neutral-200">
              Showing{" "}
              <span className="text-orange-600">
                {filteredOffices.length}
              </span>{" "}
              of {offices.length} offices
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="relative block min-w-0">
              <span className="sr-only">Search offices</span>

              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400 dark:text-neutral-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.386a1 1 0 01-1.414 1.415l-4.386-4.387zM8 14a6 6 0 100-12 6 6 0 000 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search offices, departments or services"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:focus:border-orange-400 dark:focus:bg-neutral-950"
              />
            </label>

            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
            >
              Clear filters
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {QUICK_CATEGORIES.map((category) => {
              const active = category === departmentFilter;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setDepartmentFilter(category)}
                  className={`inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-orange-500 bg-orange-600 text-white shadow-lg shadow-orange-500/20"
                      : "border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  }`}
                >
                  {category}
                </button>
              );
            })}

            <button
              type="button"
              onClick={handleToggleNearMe}
              disabled={geoLoading}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                showNearMe
                  ? "border-orange-600 bg-orange-600 text-white shadow-lg shadow-orange-500/20"
                  : userLocation
                  ? "border-green-200 bg-green-50 text-green-700 hover:bg-green-100 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
                  : "border-slate-200 bg-slate-100 text-slate-700 hover:border-orange-300 hover:bg-orange-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>

              {geoLoading
                ? "Getting location..."
                : showNearMe
                ? "Near Me (On)"
                : "Near Me"}
            </button>
          </div>

          {showNearMe && userLocation && (
            <div className="mt-4 flex flex-wrap items-center gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-300">
              <span className="font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-neutral-400">
                Radius
              </span>

              <span className="font-semibold text-slate-900 dark:text-white">
                {nearbyRadius} km
              </span>

              <input
                type="range"
                min="5"
                max="50"
                step="5"
                value={nearbyRadius}
                onChange={(e) =>
                  setNearbyRadius(parseInt(e.target.value, 10))
                }
                className="w-40"
              />
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-neutral-400">
              Office map
            </p>

            <p className="text-sm text-slate-600 dark:text-neutral-400">
              Open all filtered locations on the interactive map.
            </p>
          </div>

          <button
            onClick={() => navigate("/map")}
            className="inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                d="M10.5 1.5H3.75A2.25 2.25 0 001.5 3.75v12.5A2.25 2.25 0 003.75 18.5h12.5a2.25 2.25 0 002.25-2.25V9.5M14 4.5l4 4m0 0l-4 4m4-4H9"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            View All Offices on Interactive Map
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-full rounded-3xl border border-dashed border-orange-300 bg-white/90 p-14 text-center text-orange-600 shadow-sm dark:bg-neutral-900/90 dark:text-orange-400">
              <div className="mb-3 text-2xl font-semibold">
                Loading offices...
              </div>

              <p className="text-sm text-slate-500 dark:text-neutral-400">
                Fetching the latest public service locations and contact
                details.
              </p>
            </div>
          ) : error ? (
            <div className="col-span-full rounded-3xl border border-red-300 bg-red-50/70 p-14 text-center text-red-700 shadow-sm dark:bg-red-900/20 dark:text-red-300">
              <div className="mb-3 text-2xl font-semibold">
                Unable to load offices
              </div>

              <p className="text-sm">{error}</p>
            </div>
          ) : filteredOffices.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-slate-200 bg-white/90 p-14 text-center text-slate-600 shadow-sm dark:border-neutral-800 dark:bg-neutral-900/95 dark:text-neutral-300">
              <div className="mb-3 text-2xl font-semibold">
                No matching offices found
              </div>

              <p className="text-sm">
                {showNearMe
                  ? `No offices within ${nearbyRadius}km of your location. Try increasing the radius.`
                  : "Try a broader term or remove a filter to reveal more departments."}
              </p>
            </div>
          ) : (
            <>
              <div className="col-span-full">
                <button
                  onClick={() => navigate("/map")}
                  className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      d="M10.5 1.5H3.75A2.25 2.25 0 001.5 3.75v12.5A2.25 2.25 0 003.75 18.5h12.5a2.25 2.25 0 002.25-2.25V9.5M14 4.5l4 4m0 0l-4 4m4-4H9"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  View All Offices on Interactive Map
                </button>
              </div>

              {filteredOffices.map((office, index) => (
                <OfficeCard
                  key={office.id || office["Office Name"] || index}
                  office={office}
                  userLocation={showNearMe ? userLocation : null}
                  highlighted={
                    highlightOfficeId &&
                    String(office.id) === String(highlightOfficeId)
                  }
                  onViewDetails={setActiveOfficeDetail}
                />
              ))}
            </>
          )}
        </div>
      </div>

      <OfficeDetailModal
        activeOfficeDetail={activeOfficeDetail}
        setActiveOfficeDetail={setActiveOfficeDetail}
        userLocation={userLocation}
      />
    </section>
  );
}