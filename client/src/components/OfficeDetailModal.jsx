import React, { useState, useEffect } from "react";
import { routeService } from "../services/routeService";
import { openGoogleMapsDirections, getOfficeCoordinates } from "../utils/distance";

const getOfficeValue = (office, keys, fallback = "") => {
  const value = keys
    .map((key) => office?.[key])
    .find((item) => item !== undefined && item !== null && `${item}`.trim());

  return value || fallback;
};

function OfficeDetailModal({
  activeOfficeDetail,
  setActiveOfficeDetail,
  userLocation = null,
}) {
  const [routeInfo, setRouteInfo] = useState(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState(null);

  const details = activeOfficeDetail || {};

  const officeName = getOfficeValue(details, [
    "Office Name",
    "name",
    "title",
  ]);

  const department = getOfficeValue(activeOfficeDetail, [
    "Department",
    "Department Name",
    "Assigned Category",
    "department",
    "category",
  ]);

  const address = getOfficeValue(activeOfficeDetail, [
    "Address",
    "address",
    "location",
  ]);

  const contactNumber = getOfficeValue(activeOfficeDetail, [
    "Contact Number",
    "contact_phone",
    "phone",
  ]);

  const email = getOfficeValue(activeOfficeDetail, [
    "Email",
    "email_address",
    "email",
  ]);

  const workingHours = getOfficeValue(activeOfficeDetail, [
    "Working Hours",
    "working_hours",
    "hours",
  ]);

  const services = getOfficeValue(activeOfficeDetail, [
    "Services Provided",
    "services",
    "description",
  ]);

  const mapLink = getOfficeValue(activeOfficeDetail, [
    "Google Maps Link",
    "googleMapsLink",
    "mapsLink",
    "mapLink",
  ]);

  const officeCoords = getOfficeCoordinates(details);
  const officeLat = officeCoords?.latitude;
  const officeLng = officeCoords?.longitude;
  const hasOfficeCoordinates = officeCoords !== null;

  // Fetch route info if user location is available
  useEffect(() => {
    if (!userLocation || !hasOfficeCoordinates) return;

    if (!userLocation.latitude || !userLocation.longitude) {
      setRouteError("User location is unavailable.");
      return;
    }

    const fetchRoute = async () => {
      setRouteLoading(true);
      setRouteError(null);

      try {
        const route = await routeService.getDrivingRoute(
          Number(userLocation.latitude),
          Number(userLocation.longitude),
          Number(officeLat),
          Number(officeLng)
        );
        setRouteInfo(route);
      } catch (err) {
        console.error("Route fetch error:", err);
        setRouteError(err.message || "Unable to fetch route details.");
      } finally {
        setRouteLoading(false);
      }
    };

    fetchRoute();
  }, [userLocation, hasOfficeCoordinates, officeLat, officeLng]);

  if (!activeOfficeDetail) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-2xl my-8 rounded-3xl border border-gray-100 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-start justify-between rounded-t-3xl bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-6 text-white">
          <div className="flex-1">
            <span className="mb-2 block w-max rounded-full border border-white/20 bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {department || "Office"}
            </span>

            <h3 className="text-xl font-black leading-snug sm:text-2xl">
              {officeName || "Government Office"}
            </h3>

            <span className="mt-1 block text-xs font-semibold text-orange-100">
              {address ? address.split(",")[0] : "Address not available"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveOfficeDetail(null)}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Close office details"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto max-h-[calc(90vh-200px)] p-6 text-gray-800 dark:text-neutral-200 sm:p-8">
          {/* Full Address */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/40 dark:bg-blue-950/20">
            <span className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-blue-800 dark:text-blue-400">
              Office Address
            </span>
            <p className="text-base font-semibold text-blue-950 dark:text-blue-300">
              {address || "Address not available"}
            </p>
          </div>

          {/* Contact Information */}
          <div className="grid gap-4 sm:grid-cols-2">
            {contactNumber && contactNumber !== "Not available" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/70">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Phone
                </span>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                  {contactNumber}
                </p>
                <a
                  href={`tel:${contactNumber.replace(/\s+/g, "")}`}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.151.301.394.534.69.607.339.086.718.026 1.032-.325l1.39-1.393a1 1 0 011.414 0l2.83 2.83a1 1 0 010 1.414l-1.393 1.39c-.35.314-.41.693-.325 1.032.073.296.306.539.607.69l.773 1.548a1 1 0 011.06.54l.435.74a1 1 0 01-.836.986L15 17.154a1 1 0 01-1-.986c0-5.686-4.314-10-10-10z" />
                  </svg>
                  Call Now
                </a>
              </div>
            )}

            {email && email !== "Not available" && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/70">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Email
                </span>
                <p className="mt-2 break-all text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {email}
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-600 dark:border-neutral-700 dark:text-slate-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  Send Email
                </a>
              </div>
            )}
          </div>

          {/* Working Hours */}
          {workingHours && workingHours !== "Hours unavailable" && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/70">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Working Hours
              </span>
              <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {workingHours}
              </p>
            </div>
          )}

          {/* Route Information */}
          {userLocation && hasOfficeCoordinates && (
            <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4 dark:border-orange-500/20 dark:bg-orange-500/10">
              <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-orange-700 dark:text-orange-300">
                Route Information
              </span>

              {routeLoading && <p className="text-sm text-orange-700 dark:text-orange-200">Loading route details...</p>}
              {routeError && (
                <p className="text-sm text-red-700 dark:text-red-200">{routeError}</p>
              )}

              {!routeLoading && routeInfo && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg bg-white p-3 dark:bg-neutral-800">
                      <p className="text-xs uppercase tracking-wider text-orange-700 dark:text-orange-300">
                        Distance
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                        {routeInfo.distanceKm || "—"}
                      </p>
                    </div>
                    <div className="rounded-lg bg-white p-3 dark:bg-neutral-800">
                      <p className="text-xs uppercase tracking-wider text-orange-700 dark:text-orange-300">
                        Estimated Time
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                        {routeInfo.durationMin ? `${routeInfo.durationMin} min` : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Services Provided */}
          {services && services !== "Not available" && (
            <div className="space-y-3 border-t border-gray-100 pt-4 dark:border-neutral-800">
              <h4 className="text-sm font-bold uppercase tracking-widest">
                Services Provided
              </h4>

              <div className="space-y-2">
                {services.split(/[,;•\n]/).map((service, idx) => {
                  const trimmed = service.trim();
                  return trimmed ? (
                    <div
                      key={`${trimmed}-${idx}`}
                      className="flex items-start gap-3 text-sm text-gray-600 dark:text-neutral-400"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-600" />
                      <span>{trimmed}</span>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col justify-end gap-3 rounded-b-3xl border-t border-gray-100 bg-gray-50 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-900 sm:flex-row">
          <button
            type="button"
            onClick={() => setActiveOfficeDetail(null)}
            className="w-full rounded-xl border border-gray-200 bg-white px-6 py-3 font-bold text-gray-700 transition hover:bg-gray-100 dark:bg-neutral-950 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800 sm:w-auto"
          >
            Close
          </button>

          {mapLink && mapLink !== "#" && (
            <a
              href={mapLink}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-xl bg-orange-600 px-6 py-3 font-bold text-white shadow-md transition hover:bg-orange-700 sm:w-auto"
            >
              View on Map
            </a>
          )}

          {userLocation && hasOfficeCoordinates && (
            <button
              type="button"
              onClick={() => {
                openGoogleMapsDirections(
                  userLocation.latitude,
                  userLocation.longitude,
                  officeLat,
                  officeLng,
                  officeName
                );
              }}
              className="w-full rounded-xl bg-orange-500 px-6 py-3 font-bold text-white shadow-md transition hover:bg-orange-600 sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Get Directions
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default OfficeDetailModal;
