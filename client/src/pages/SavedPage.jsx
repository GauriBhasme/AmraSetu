import React from "react";
import { Link } from "react-router-dom";

function SavedPage({ loggedInUser, savedSchemesList }) {
  if (!loggedInUser || loggedInUser.isGuest) {
    return (
      <section className="min-h-screen bg-gray-50 py-12 transition-colors duration-300 dark:bg-neutral-950 flex items-center justify-center">
        <div className="max-w-md w-full rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 dark:bg-neutral-850">
            <svg className="h-8 w-8 text-orange-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-black text-gray-900 dark:text-white">Registered Citizens Only</h2>
          <p className="mb-6 text-sm text-gray-500 dark:text-neutral-450">
            Saved items are only available for verified citizen profiles.
          </p>
          <div className="flex flex-col gap-3">
            <Link to="/login" className="block w-full rounded-xl bg-orange-600 py-3 text-center font-extrabold text-white shadow-md transition hover:bg-orange-700">
              Sign In
            </Link>
            <Link to="/" className="block w-full rounded-xl bg-gray-100 py-3 text-center font-bold text-gray-700 transition hover:bg-gray-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-750">
              Browse as Guest
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 transition-colors duration-300 dark:bg-neutral-950">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xl dark:border-neutral-800 dark:bg-neutral-900 sm:p-10">
          <span className="mb-4 inline-flex rounded-full border border-orange-100 bg-orange-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-700 dark:border-orange-900/50 dark:bg-orange-950/40">
            Saved bookmarks
          </span>

          <h1 className="text-3xl font-black text-gray-900 dark:text-white sm:text-4xl">
            {savedSchemesList.length} saved scheme
            {savedSchemesList.length === 1 ? "" : "s"}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-neutral-400">
            Saved scheme cards are managed only inside the Schemes dashboard, so
            the catalog stays in one place across the project.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/schemes"
              className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-700"
            >
              Open Schemes Dashboard
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-6 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-neutral-850"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SavedPage;
