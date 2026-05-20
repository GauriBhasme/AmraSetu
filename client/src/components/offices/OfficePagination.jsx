function OfficePagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const pages = Array.from({ length: pagination.totalPages }, (_, index) => index + 1);

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-5">
      <p className="text-sm font-semibold text-gray-500">
        Page {pagination.page} of {pagination.totalPages} ({pagination.total} offices)
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={!pagination.hasPreviousPage}
          onClick={() => onPageChange(pagination.page - 1)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-bold text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        {pages.map((page) => (
          <button
            type="button"
            key={page}
            onClick={() => onPageChange(page)}
            className={`h-10 w-10 rounded-lg text-sm font-black ${
              page === pagination.page
                ? "bg-orange-600 text-white"
                : "border border-gray-200 bg-white text-gray-700 hover:bg-orange-50"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          disabled={!pagination.hasNextPage}
          onClick={() => onPageChange(pagination.page + 1)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-bold text-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default OfficePagination;
