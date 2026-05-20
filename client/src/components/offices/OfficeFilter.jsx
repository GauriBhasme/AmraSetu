import { OFFICE_SORT_OPTIONS } from "../../constants/officeConstants";

function OfficeFilter({ filters, departments, onChange, onReset }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 lg:self-start">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-black text-gray-950">Filters</h2>
        <button type="button" onClick={onReset} className="text-sm font-black text-orange-600 hover:text-orange-700">
          Reset
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <label className="block">
          <span className="text-xs font-black uppercase tracking-wide text-gray-500">Department</span>
          <select
            value={filters.department}
            onChange={(event) => update("department", event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-orange-500"
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-black uppercase tracking-wide text-gray-500">City</span>
          <input
            value={filters.city}
            onChange={(event) => update("city", event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-200 px-3 text-sm font-semibold outline-none focus:border-orange-500"
            placeholder="Amravati"
          />
        </label>

        <label className="block">
          <span className="text-xs font-black uppercase tracking-wide text-gray-500">State</span>
          <input
            value={filters.state}
            onChange={(event) => update("state", event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-200 px-3 text-sm font-semibold outline-none focus:border-orange-500"
            placeholder="Maharashtra"
          />
        </label>

        <label className="block">
          <span className="text-xs font-black uppercase tracking-wide text-gray-500">Pincode</span>
          <input
            value={filters.pincode}
            onChange={(event) => update("pincode", event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-200 px-3 text-sm font-semibold outline-none focus:border-orange-500"
            placeholder="444601"
          />
        </label>

        <label className="block">
          <span className="text-xs font-black uppercase tracking-wide text-gray-500">Sort</span>
          <select
            value={filters.sort}
            onChange={(event) => update("sort", event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-900 outline-none focus:border-orange-500"
          >
            {OFFICE_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </aside>
  );
}

export default OfficeFilter;
