import { Link } from "react-router-dom";
import { formatOfficeAddress, formatOfficeTimings, getMapsUrl } from "../../utils/officeUtils";

function OfficeCard({ office }) {
  const mapsUrl = getMapsUrl(office);

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-orange-700">
            {office.department?.name || "Government Office"}
          </span>
          {office.distance_km !== undefined && (
            <span className="text-xs font-bold text-gray-500">{office.distance_km} km</span>
          )}
        </div>

        <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-emerald-100 text-orange-700">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18M5 21V7l8-4 6 4v14M9 10h1m4 0h1M9 14h1m4 0h1M9 18h1m4 0h1" />
          </svg>
        </div>

        <h2 className="mt-4 text-xl font-black leading-snug text-gray-950">{office.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">{formatOfficeAddress(office)}</p>

        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <p className="flex gap-2">
            <span className="font-black text-gray-900">Phone:</span>
            <span>{office.contact_phone || "Not available"}</span>
          </p>
          <p className="flex gap-2">
            <span className="font-black text-gray-900">Timings:</span>
            <span>{formatOfficeTimings(office)}</span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          to={`/offices/${office.id}`}
          className="flex-1 rounded-lg bg-orange-600 px-4 py-2.5 text-center text-sm font-black text-white hover:bg-orange-700"
        >
          View Details
        </Link>
        {mapsUrl && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-black text-gray-700 hover:bg-gray-50"
          >
            Map
          </a>
        )}
      </div>
    </article>
  );
}

export default OfficeCard;
