import { useState } from "react";

function OfficeSearch({ initialValue = "", onSearch, variant = "default" }) {
  const [query, setQuery] = useState(initialValue);
  const isHero = variant === "hero";

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label htmlFor="officeSearch" className="sr-only">
        Search offices
      </label>
      <input
        id="officeSearch"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by office, city, address, pincode"
        className={`min-h-12 flex-1 rounded-xl border px-4 text-sm font-semibold text-gray-900 outline-none focus:ring-2 ${
          isHero
            ? "border-white/30 bg-white shadow-lg focus:border-white focus:ring-white/40"
            : "border-gray-200 bg-white focus:border-orange-500 focus:ring-orange-100"
        }`}
      />
      <button
        type="submit"
        className={`min-h-12 rounded-xl px-6 text-sm font-black shadow-sm ${
          isHero
            ? "bg-gray-950 text-white hover:bg-gray-900"
            : "bg-orange-600 text-white hover:bg-orange-700"
        }`}
      >
        Search
      </button>
    </form>
  );
}

export default OfficeSearch;
