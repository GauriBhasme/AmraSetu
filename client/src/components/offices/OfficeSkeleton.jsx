function OfficeSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
          <div className="mt-5 h-6 w-3/4 animate-pulse rounded bg-gray-200" />
          <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-100" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-gray-100" />
          <div className="mt-6 h-10 w-full animate-pulse rounded-lg bg-gray-100" />
        </div>
      ))}
    </div>
  );
}

export default OfficeSkeleton;
