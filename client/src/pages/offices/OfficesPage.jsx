import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmptyState from "../../components/offices/EmptyState";
import OfficeCard from "../../components/offices/OfficeCard";
import OfficeError from "../../components/offices/OfficeError";
import OfficeFilter from "../../components/offices/OfficeFilter";
import OfficePagination from "../../components/offices/OfficePagination";
import OfficeSearch from "../../components/offices/OfficeSearch";
import OfficeSkeleton from "../../components/offices/OfficeSkeleton";
import { DEFAULT_OFFICE_FILTERS, OFFICE_PAGE_SIZE } from "../../constants/officeConstants";
import { useOfficeDepartments, useOffices } from "../../hooks/useOffices";
import { compactFilters } from "../../utils/officeUtils";

function OfficesPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(DEFAULT_OFFICE_FILTERS);
  const { departments } = useOfficeDepartments();

  const queryParams = useMemo(
    () => compactFilters({ ...filters, page, limit: OFFICE_PAGE_SIZE }),
    [filters, page]
  );

  const { offices, pagination, loading, error, reload } = useOffices({ params: queryParams });

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const handleSearch = (query) => {
    navigate(`/offices/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="bg-gray-50">
      <div className="bg-gradient-to-br from-orange-700 via-orange-600 to-emerald-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-black text-white backdrop-blur hover:bg-white/20"
          >
            <span aria-hidden="true">←</span>
            Back to Home
          </button>
          <div className="grid gap-8 lg:grid-cols-[1fr_460px] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-100">Government Offices</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl">
                Find the right public office faster
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-orange-50/90">
                Search departments, contact details, timings, addresses, and map locations in one clean directory.
              </p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/15 p-4 shadow-2xl backdrop-blur">
              <OfficeSearch onSearch={handleSearch} variant="hero" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <OfficeFilter
            filters={filters}
            departments={departments}
            onChange={handleFilterChange}
            onReset={() => {
              setFilters(DEFAULT_OFFICE_FILTERS);
              setPage(1);
            }}
          />

          <div>
            {error && <OfficeError message={error} onRetry={reload} />}

            {loading ? (
              <OfficeSkeleton count={OFFICE_PAGE_SIZE} />
            ) : offices.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {offices.map((office) => (
                    <OfficeCard key={office.id} office={office} />
                  ))}
                </div>
                <OfficePagination pagination={pagination} onPageChange={setPage} />
              </>
            ) : (
              <EmptyState />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OfficesPage;
