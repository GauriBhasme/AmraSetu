import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import EmptyState from "../../components/offices/EmptyState";
import OfficeCard from "../../components/offices/OfficeCard";
import OfficeError from "../../components/offices/OfficeError";
import OfficePagination from "../../components/offices/OfficePagination";
import OfficeSearch from "../../components/offices/OfficeSearch";
import OfficeSkeleton from "../../components/offices/OfficeSkeleton";
import { OFFICE_PAGE_SIZE } from "../../constants/officeConstants";
import { useOffices } from "../../hooks/useOffices";

function SearchOfficesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [page, setPage] = useState(1);
  const params = useMemo(() => ({ search: query, page, limit: OFFICE_PAGE_SIZE }), [page, query]);
  const { offices, pagination, loading, error, reload } = useOffices({ mode: "search", params });

  const handleSearch = (nextQuery) => {
    setPage(1);
    navigate(`/offices/search?q=${encodeURIComponent(nextQuery)}`);
  };

  return (
    <section className="bg-gray-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/offices" className="text-sm font-black text-orange-600 hover:text-orange-700">
          Back to offices
        </Link>
        <div className="mb-8 mt-4 grid gap-5 lg:grid-cols-[1fr_520px] lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-600">Search Offices</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-950">
              Results for {query ? `"${query}"` : "all offices"}
            </h1>
          </div>
          <OfficeSearch initialValue={query} onSearch={handleSearch} />
        </div>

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
          <EmptyState title="No matching offices" message="Try a different office name, city, department, or pincode." />
        )}
      </div>
    </section>
  );
}

export default SearchOfficesPage;
