import React from "react";
import { Link } from "react-router-dom";

function Dashboard({ loggedInUser, savedSchemeIds }) {
  if (loggedInUser && loggedInUser.isGuest) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-gray-50 py-16 transition-colors duration-300 dark:bg-neutral-950">
        <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 dark:bg-neutral-850">
            <svg
              className="h-8 w-8 text-orange-600 dark:text-orange-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-black text-gray-900 dark:text-white">
            Registered Citizens Only
          </h2>
          <p className="mb-6 text-sm text-gray-500 dark:text-neutral-400">
            Create a verified profile to access your account dashboard.
          </p>
          <div className="space-y-3">
            <Link
              to="/register"
              className="block w-full rounded-xl bg-orange-600 py-3 text-center font-extrabold text-white shadow-md transition hover:bg-orange-700"
            >
              Register Profile Now
            </Link>
            <Link
              to="/schemes"
              className="block w-full rounded-xl bg-gray-100 py-3 text-center font-bold text-gray-700 transition hover:bg-gray-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-750"
            >
              Open Schemes Dashboard
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-10 transition-colors duration-300 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 p-6 text-white shadow-xl sm:p-8">
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-flex rounded-full border border-white/25 bg-white/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
              Unified Citizen Dashboard
            </span>
            <h2 className="text-3xl font-black sm:text-4xl">
              Namaste, {loggedInUser?.name || "Citizen"}
            </h2>
            <p className="text-sm font-medium text-orange-50/90">
              Manage your account, profile, and assistant workflows here.
              Scheme browsing is now isolated to the dedicated Schemes
              dashboard.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-400">
              Saved bookmarks
            </p>
            <p className="mt-3 text-3xl font-black text-gray-900 dark:text-white">
              {savedSchemeIds.length}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-neutral-400">
              Bookmark management is available from the Schemes dashboard.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-400">
              Profile category
            </p>
            <p className="mt-3 text-2xl font-black text-gray-900 dark:text-white">
              {loggedInUser?.category || "Not set"}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-neutral-400">
              Update your profile details from the profile page.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-neutral-400">
              Assistant
            </p>
            <p className="mt-3 text-2xl font-black text-gray-900 dark:text-white">
              Ready
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-neutral-400">
              Ask AmraSathi questions from the chatbot page.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-orange-50 p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-700 dark:text-orange-300">
                Dedicated scheme area
              </p>
              <h3 className="mt-2 text-2xl font-black text-gray-900 dark:text-white">
                Open the Schemes dashboard to browse, filter, save, and view
                details.
              </h3>
            </div>
            <Link
              to="/schemes"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-orange-600 px-6 py-3 text-sm font-black text-white shadow-md transition hover:bg-orange-700"
            >
              Go to Schemes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
