import { Link, useParams } from "react-router-dom";
import EmptyState from "../../components/offices/EmptyState";
import OfficeSkeleton from "../../components/offices/OfficeSkeleton";
import { useOfficeDetails } from "../../hooks/useOffices";
import { formatOfficeAddress, formatOfficeTimings, getMapsUrl } from "../../utils/officeUtils";

function OfficeDetailsPage() {
  const { id } = useParams();
  const { office, loading, error } = useOfficeDetails(id);

  if (loading) {
    return (
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <OfficeSkeleton count={1} />
        </div>
      </section>
    );
  }

  if (error || !office) {
    return (
      <section className="bg-gray-50 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <EmptyState title="Office not found" message={error || "The requested office could not be found."} />
        </div>
      </section>
    );
  }

  const mapsUrl = getMapsUrl(office);

  return (
    <section className="bg-gray-50 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link to="/offices" className="text-sm font-black text-orange-600 hover:text-orange-700">
          Back to offices
        </Link>

        <div className="mt-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="rounded-full border border-orange-100 bg-orange-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-orange-700">
                {office.department?.name || "Government Office"}
              </span>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-gray-950">{office.name}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600">{formatOfficeAddress(office)}</p>
            </div>
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-orange-600 px-5 py-3 text-center text-sm font-black text-white hover:bg-orange-700"
              >
                Open Google Maps
              </a>
            )}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <DetailItem label="Department" value={office.department?.name} />
            <DetailItem label="Contact email" value={office.contact_email} />
            <DetailItem label="Contact phone" value={office.contact_phone} />
            <DetailItem label="Timings" value={formatOfficeTimings(office)} />
            <DetailItem label="City" value={office.city} />
            <DetailItem label="State" value={office.state} />
            <DetailItem label="Pincode" value={office.pincode} />
            <DetailItem
              label="Location coordinates"
              value={
                office.latitude && office.longitude
                  ? `${office.latitude}, ${office.longitude}`
                  : "Coordinates not available"
              }
            />
          </div>

          <div className="mt-8 rounded-xl border border-gray-100 bg-gray-50 p-5">
            <h2 className="text-sm font-black uppercase tracking-wide text-gray-500">Full address</h2>
            <p className="mt-2 text-base font-semibold leading-7 text-gray-900">
              {office.address || "Address not available"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-gray-500">{label}</p>
      <p className="mt-2 text-sm font-bold text-gray-950">{value || "Not available"}</p>
    </div>
  );
}

export default OfficeDetailsPage;
