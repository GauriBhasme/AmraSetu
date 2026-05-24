import React, { useMemo, useState } from "react";
import { openGoogleMapsDirections, formatDistance } from "../utils/distance";

const DEPARTMENT_IMAGE_SETS = {
  Health: [
    "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce8?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504813184591-015556c5c522?auto=format&fit=crop&w=600&q=80"
  ],
  Agriculture: [
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c3a9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=600&q=80"
  ],
  Education: [
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
  ],
  "Women Welfare": [
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80"
  ],
  "Social Welfare": [
    "https://images.unsplash.com/photo-1523475496153-3d6cc132aa61?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1469571486040-7a9b13de3d67?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80"
  ],
  Revenue: [
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1443026248164-357f2219852b?auto=format&fit=crop&w=600&q=80"
  ],
  Default: [
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80"
  ]
};

export default function OfficeCard({ office, userLocation = null, highlighted = false }) {
  const [expanded, setExpanded] = useState(false);

  const dept = useMemo(() => {
    return (office["Department Name"] || office["Department"] || office["Assigned Category"] || "").toLowerCase();
  }, [office]);

  const imageUrl = useMemo(() => {
    const nameKey = office.id || office["Office Name"] || "";
    
    // Hash function to select a stable image
    let hash = 0;
    for (let i = 0; i < nameKey.length; i++) {
      hash = nameKey.charCodeAt(i) + ((hash << 5) - hash);
    }
    const idx = Math.abs(hash);

    let imageSet = DEPARTMENT_IMAGE_SETS.Default;
    if (dept.includes("health") || dept.includes("medical")) {
      imageSet = DEPARTMENT_IMAGE_SETS.Health;
    } else if (dept.includes("agriculture") || dept.includes("farm") || dept.includes("forest")) {
      imageSet = DEPARTMENT_IMAGE_SETS.Agriculture;
    } else if (dept.includes("education") || dept.includes("school") || dept.includes("college")) {
      imageSet = DEPARTMENT_IMAGE_SETS.Education;
    } else if (dept.includes("women") || dept.includes("child")) {
      imageSet = DEPARTMENT_IMAGE_SETS["Women Welfare"];
    } else if (dept.includes("social") || dept.includes("welfare") || dept.includes("tribal")) {
      imageSet = DEPARTMENT_IMAGE_SETS["Social Welfare"];
    } else if (dept.includes("revenue") || dept.includes("collector") || dept.includes("police") || dept.includes("municipal") || dept.includes("tahsil") || dept.includes("general")) {
      imageSet = DEPARTMENT_IMAGE_SETS.Revenue;
    }

    return imageSet[idx % imageSet.length];
  }, [dept, office.id, office["Office Name"]]);

  const services = useMemo(() => {
    const raw = office["Services Provided"] || "Not available";
    return raw
      .split(/[,;•\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [office]);

  const summaryServices = services.slice(0, 3);

  return (
    <article className={`group overflow-hidden rounded-[32px] border transition duration-300 hover:-translate-y-1 ${
      highlighted
        ? "border-orange-500 bg-neutral-950 shadow-xl shadow-orange-500/25 dark:border-orange-500 dark:bg-neutral-950 dark:shadow-black/40 ring-2 ring-orange-500/30"
        : "border-slate-200 bg-white shadow-lg shadow-slate-200/40 hover:shadow-2xl hover:shadow-orange-300/20 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-black/20"
    }`}>
      {/* Compact Gradient and Icon Header */}
      <div className="relative overflow-hidden h-36 bg-gradient-to-br from-slate-900 to-slate-950 dark:from-neutral-900 dark:to-neutral-950 border-b border-slate-100 dark:border-neutral-800">
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        
        {/* Department specific gradient accent */}
        <div className={`absolute right-0 top-0 w-32 h-32 rounded-full blur-2xl opacity-40 ${
          dept.includes("health") || dept.includes("medical") ? "bg-emerald-500" :
          dept.includes("agriculture") || dept.includes("farm") || dept.includes("forest") ? "bg-green-500" :
          dept.includes("education") || dept.includes("school") || dept.includes("college") ? "bg-blue-500" :
          dept.includes("women") || dept.includes("child") ? "bg-pink-500" :
          dept.includes("social") || dept.includes("welfare") ? "bg-purple-500" :
          "bg-orange-500"
        }`}></div>

        <div className="absolute inset-0 flex items-center p-5 gap-4">
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md shadow-black/20 ${
            dept.includes("health") || dept.includes("medical") ? "bg-emerald-650 text-emerald-100" :
            dept.includes("agriculture") || dept.includes("farm") || dept.includes("forest") ? "bg-green-650 text-green-100" :
            dept.includes("education") || dept.includes("school") || dept.includes("college") ? "bg-blue-650 text-blue-100" :
            dept.includes("women") || dept.includes("child") ? "bg-pink-650 text-pink-100" :
            dept.includes("social") || dept.includes("welfare") ? "bg-purple-650 text-purple-100" :
            "bg-orange-650 text-orange-100"
          }`}>
            {/* Dynamic SVG Icon */}
            {dept.includes("health") || dept.includes("medical") ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 10.5V20a2 2 0 01-2 2H7a2 2 0 01-2-2v-9.5m14 0V9a2 2 0 00-2-2h-3m-9 3.5V9a2 2 0 012-2h3m0-4h4a2 2 0 012 2v2H6V5a2 2 0 012-2zm3 9h2m-1-1v2" />
              </svg>
            ) : dept.includes("agriculture") || dept.includes("farm") || dept.includes("forest") ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M12 3a9 9 0 019 9v9H3v-9a9 9 0 019-9z" />
              </svg>
            ) : dept.includes("education") || dept.includes("school") || dept.includes("college") ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13.181V17c0 .85.33 1.65.92 2.24l.08.08C7.59 20.91 9.73 21 12 21s4.41-.09 5.92-1.68l.08-.08c.59-.59.92-1.39.92-2.24v-3.819" />
              </svg>
            ) : dept.includes("women") || dept.includes("child") ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            ) : dept.includes("social") || dept.includes("welfare") || dept.includes("tribal") ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold tracking-wider text-orange-400">
              {office["Department Name"] || office["Department"] || "Government Office"}
            </p>
            <h2 className="text-base font-extrabold text-white leading-tight mt-1 truncate max-w-[180px] sm:max-w-[280px]" title={office["Office Name"]}>
              {office["Office Name"] || "Unnamed Office"}
            </h2>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
            highlighted
              ? "bg-orange-500/20 text-orange-300 border border-orange-500/35"
              : "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300"
          }`}>
            {office["Department Name"] || office["Department"] || "Public Service"}
          </span>
          <span className={`rounded-full border px-2.5 py-1 text-[10px] font-medium ${
            highlighted
              ? "border-neutral-800 bg-neutral-900 text-neutral-350"
              : "border-slate-100 bg-slate-50 text-slate-500 dark:border-neutral-850 dark:bg-neutral-900 dark:text-neutral-400"
          }`}>
            {office["Working Hours"] || "Hours unavailable"}
          </span>
        </div>

        <div className="space-y-3 text-sm text-slate-700 dark:text-neutral-300">
          {/* Address Line with Icon */}
          <div className={`flex items-start gap-3 rounded-2xl p-3.5 border ${
            highlighted
              ? "bg-neutral-900 border-neutral-800"
              : "bg-slate-50/70 dark:bg-neutral-950/40 border-slate-100/40 dark:border-neutral-800/40"
          }`}>
            <span className="mt-0.5 text-orange-500 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </span>
            <div>
              <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                highlighted ? "text-neutral-400" : "text-slate-400 dark:text-neutral-500"
              }`}>Office Address</p>
              <p className={`mt-0.5 text-sm font-semibold leading-relaxed ${
                highlighted ? "text-white" : "text-slate-900 dark:text-white"
              }`}>{office["Address"] || "Address not available"}</p>
            </div>
          </div>

          {/* Contact Line with Icon */}
          <div className={`flex items-start gap-3 rounded-2xl p-3.5 border ${
            highlighted
              ? "bg-neutral-900 border-neutral-800"
              : "bg-slate-50/70 dark:bg-neutral-950/40 border-slate-100/40 dark:border-neutral-800/40"
          }`}>
            <span className="mt-0.5 text-orange-500 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </span>
            <div>
              <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                highlighted ? "text-neutral-400" : "text-slate-400 dark:text-neutral-500"
              }`}>Contact Number</p>
              <p className={`mt-0.5 text-sm font-semibold leading-relaxed ${
                highlighted ? "text-white" : "text-slate-900 dark:text-white"
              }`}>{office["Contact Number"] || "Not available"}</p>
            </div>
          </div>
        </div>

        {/* Distance Info - Show if user location is available */}
        {userLocation && office.distance !== undefined && (
          <div className={`rounded-3xl border p-4 ${
            highlighted
              ? "border-orange-500/40 bg-orange-500/10"
              : "border-orange-200 bg-orange-50/80 dark:border-orange-500/30 dark:bg-orange-500/10"
          }`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 17v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${
                    highlighted ? "text-orange-300" : "text-orange-700 dark:text-orange-300"
                  }`}>Distance from you</p>
                  <p className={`text-lg font-bold ${
                    highlighted ? "text-orange-100" : "text-orange-900 dark:text-orange-100"
                  }`}>{formatDistance(office.distance)}</p>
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

        <div className={`rounded-3xl border p-4 ${
          highlighted
            ? "border-neutral-800 bg-neutral-950"
            : "border-slate-200 bg-slate-50 dark:border-neutral-800 dark:bg-neutral-950/80"
        }`}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className={`text-sm font-semibold ${
                highlighted ? "text-white" : "text-slate-900 dark:text-white"
              }`}>Services preview</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-neutral-400">Tap to expand for full service details.</p>
            </div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className={`inline-flex items-center rounded-full border px-3 py-2 text-xs font-semibold transition ${
                highlighted
                  ? "border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-orange-400 hover:text-orange-450"
                  : "border-slate-300 bg-white text-slate-700 hover:border-orange-300 hover:text-orange-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
              }`}
            >
              {expanded ? "Hide details" : "Expand"}
            </button>
          </div>

          <div className="mt-4 grid gap-2">
            {summaryServices.map((service, idx) => (
              <span key={`${service}-${idx}`} className={`rounded-2xl px-3 py-2 text-sm shadow-sm ${
                highlighted
                  ? "bg-neutral-900 text-neutral-200"
                  : "bg-white text-slate-700 dark:bg-neutral-900 dark:text-neutral-200"
              }`}>
                {service}
              </span>
            ))}
            {services.length === 0 && (
              <span className={`rounded-2xl px-3 py-2 text-sm shadow-sm ${
                highlighted
                  ? "bg-neutral-900 text-neutral-250"
                  : "bg-white text-slate-700 dark:bg-neutral-900 dark:text-neutral-200"
              }`}>Service details unavailable</span>
            )}
            {services.length > 3 && !expanded && (
              <span className="rounded-2xl bg-orange-100 px-3 py-2 text-sm font-semibold text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">+{services.length - 3} more services available</span>
            )}
          </div>

          {expanded && services.length > 0 && (
            <div className={`mt-4 space-y-2 pt-4 border-t text-sm ${
              highlighted
                ? "border-neutral-800 text-neutral-300"
                : "border-slate-200 text-slate-700 dark:border-neutral-800 dark:text-neutral-300"
            }`}>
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
            className={`inline-flex items-center justify-center rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
              highlighted
                ? "border-neutral-800 bg-neutral-900 text-neutral-100 hover:border-orange-400 hover:text-orange-450"
                : "border-slate-200 bg-white text-slate-900 hover:border-orange-300 hover:text-orange-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
            }`}
          >
            Call office
          </a>
        </div>
      </div>
    </article>
  );
}
