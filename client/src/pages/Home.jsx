import React from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import StartChat from "../components/StartChat";

function Home({
  loggedInUser,
  searchQuery,
  setSearchQuery,
  setSelectedCategory,
}) {
  if (!loggedInUser) {
    return (
      <>
        <HeroSection
          loggedInUser={loggedInUser}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setSelectedCategory={setSelectedCategory}
        />

        <StartChat loggedInUser={loggedInUser} />
      </>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12 transition-colors duration-300 dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-orange-600 dark:text-orange-300">
            Citizen Home
          </p>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white sm:text-4xl">
            Welcome back, {loggedInUser.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-neutral-400">
            Your home page now stays focused on account access and assistance.
            Scheme browsing is handled only inside the dedicated Schemes
            dashboard.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/schemes"
              className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-orange-700"
            >
              Open Schemes Dashboard
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-neutral-850"
            >
              Go to Account Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <StartChat loggedInUser={loggedInUser} />
        </div>
      </div>
    </section>
  );
}

export default Home;
