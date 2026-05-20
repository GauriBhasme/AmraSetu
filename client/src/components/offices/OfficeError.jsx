function OfficeError({ message, onRetry }) {
  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm">
      <div className="flex flex-col gap-4 bg-gradient-to-r from-red-50 via-orange-50 to-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-black text-gray-950">Could not load offices</h2>
            <p className="mt-1 text-sm font-semibold text-red-700">{message}</p>
            <p className="mt-2 text-xs font-medium text-gray-500">
              Check that the backend is running and refresh this section.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="rounded-xl bg-red-600 px-5 py-3 text-sm font-black text-white shadow-sm hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    </div>
  );
}

export default OfficeError;
