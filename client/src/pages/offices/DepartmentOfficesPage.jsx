import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../../components/offices/EmptyState";
import OfficeCard from "../../components/offices/OfficeCard";
import OfficeError from "../../components/offices/OfficeError";
import OfficePagination from "../../components/offices/OfficePagination";
import OfficeSkeleton from "../../components/offices/OfficeSkeleton";
import { OFFICE_PAGE_SIZE } from "../../constants/officeConstants";
import { useOfficeDepartments, useOffices } from "../../hooks/useOffices";

function DepartmentOfficesPage() {
  const { departmentId } = useParams();
  const [page, setPage] = useState(1);
  const params = useMemo(() => ({ page, limit: OFFICE_PAGE_SIZE, sort: "alphabetical" }), [page]);
  const { offices, pagination, loading, error, reload } = useOffices({
    mode: "department",
    departmentId,
    params,
  });
  const { departments } = useOfficeDepartments();
  const department = departments.find((item) => item.id === departmentId);

  return (
    <section className="bg-gray-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/offices" className="text-sm font-black text-orange-600 hover:text-orange-700">
          Back to all offices
        </Link>
        <div className="mb-8 mt-4">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-600">Department Offices</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-950">
            {department?.name || "Selected department"}
          </h1>
          {department?.description && <p className="mt-3 max-w-3xl text-sm text-gray-600">{department.description}</p>}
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
          <EmptyState title="No offices in this department" />
        )}
      </div>
    </section>
  );
}

export default DepartmentOfficesPage;
