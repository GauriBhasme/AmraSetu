function EmptyState({ title = "No offices found", message = "Try changing your filters or search terms.", action = null }) {
  return (
    <div className="rounded-2xl border border-dashed border-orange-200 bg-gradient-to-br from-white to-orange-50 px-6 py-14 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 01-2-2V8l7-5 7 5v11a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h2 className="text-lg font-black text-gray-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default EmptyState;
