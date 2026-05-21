import React, { useMemo, useState } from "react";
import { openGoogleMapsDirections, formatDistance } from "../utils/distance";

const DEPARTMENT_IMAGES = {
  Health: "https://images.unsplash.com/photo-1580281657521-2fa706ea23d4?auto=format&fit=crop&w=1200&q=80",
  Agriculture: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80",
  Education: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  "Women Welfare": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  "Social Welfare": "https://images.unsplash.com/photo-1523475496153-3d6cc132aa61?auto=format&fit=crop&w=1200&q=80",
  Revenue: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=80";

export default function OfficeCard({ office, userLocation = null }) {
  const [expanded, setExpanded] = useState(false);

  const imageUrl = useMemo(() => {
    return DEPARTMENT_IMAGES[office["Department"]] || DEFAULT_IMAGE;
  }, [office]);

  const services = useMemo(() => {
    const raw = office["Services Provided"] || "Not available";
    return raw
      .split(/[,;•\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [office]);

  const summaryServices = services.slice(0, 3);

  return (
    <article className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-lg shadow-slate-200/40 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-300/20 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-black/20">
      <div className="relative overflow-hidden">
        <img
          src={imageUrl}
          alt={`${office["Department"] || "Public"} office banner`}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-3xl bg-black/40 p-4 backdrop-blur-sm text-white shadow-lg shadow-black/30">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-orange-500/10 text-orange-200 ring-1 ring-white/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7z" />
              <path d="M12 11.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" fill="currentColor" />
            </svg>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.24em] text-orange-200">{office["Department"] || "Department"}</p>
            <h2 className="text-xl font-semibold text-white leading-tight">{office["Office Name"] || "Unnamed Office"}</h2>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-600 dark:bg-orange-500/15 dark:text-orange-300">{office["Department"] || "Public Service"}</span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">{office["Working Hours"] || "Hours unavailable"}</span>
        </div>

        <div className="grid gap-4 text-sm leading-6 text-slate-600 dark:text-neutral-300">
          <div className="space-y-1 rounded-3xl bg-slate-50 p-4 dark:bg-neutral-950/80">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400">Office address</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{office["Address"] || "Address not available"}</p>
          </div>

          <div className="space-y-1 rounded-3xl bg-slate-50 p-4 dark:bg-neutral-950/80">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-neutral-400">Contact number</p>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{office["Contact Number"] || "Not available"}</p>
          </div>
        </div>

        {/* Distance Info - Show if user location is available */}
        {userLocation && office.distance !== undefined && (
          <div className="rounded-3xl border border-orange-200 bg-orange-50/80 p-4 dark:border-orange-500/30 dark:bg-orange-500/10">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 17v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-300">Distance from you</p>
                  <p className="text-lg font-bold text-orange-900 dark:text-orange-100">{formatDistance(office.distance)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (userLocation && office.latitude && office.longitude) {
                    openGoogleMapsDirections(
                      userLocation.latitude,
                      userLocation.longitude,
                      office.latitude,
                      office.longitude,
                      office.name || "Office"
                    );
                  }
                }}
                className="inline-flex items-center justify-center rounded-full bg-orange-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-700"
              >
                Directions
              </button>
            </div>
          </div>
        )}

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/80">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Services preview</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-neutral-400">Tap to expand for full service details.</p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
            >
              {expanded ? "Hide details" : "Expand"}
            </button>
          </div>

          <div className="mt-4 grid gap-2">
            {summaryServices.map((service, idx) => (
              <span key={`${service}-${idx}`} className="rounded-2xl bg-white px-3 py-2 text-sm text-slate-700 shadow-sm dark:bg-neutral-900 dark:text-neutral-200">
                {service}
              </span>
            ))}
            {services.length === 0 && (
              <span className="rounded-2xl bg-white px-3 py-2 text-sm text-slate-700 shadow-sm dark:bg-neutral-900 dark:text-neutral-200">Service details unavailable</span>
            )}
            {services.length > 3 && !expanded && (
              <span className="rounded-2xl bg-orange-100 px-3 py-2 text-sm font-semibold text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">+{services.length - 3} more services available</span>
            )}
          </div>

          {expanded && services.length > 0 && (
            <div className="mt-4 space-y-2 pt-4 border-t border-slate-200 text-sm text-slate-700 dark:border-neutral-800 dark:text-neutral-300">
              {services.map((service, idx) => (
                <div key={`detail-${idx}`} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-orange-500" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={office["Google Maps Link"] || "#"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-3xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            View on Map
          </a>
          {userLocation && office.latitude && office.longitude && (
            <button
              type="button"
              onClick={() => {
                openGoogleMapsDirections(
                  userLocation.latitude,
                  userLocation.longitude,
                  office.latitude,
                  office.longitude,
                  office.name || "Office"
                );
              }}
              className="inline-flex items-center justify-center gap-2 rounded-3xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Get Directions
            </button>
          )}
          <a
            href={office["Contact Number"] ? `tel:${office["Contact Number"].replace(/\s+/g, "")}` : "#"}
            className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-orange-300 hover:text-orange-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
          >
            Call office
          </a>
        </div>
      </div>
    </article>
  );
}
