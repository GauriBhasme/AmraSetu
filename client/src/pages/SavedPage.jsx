import React from "react";
import SchemeCard from "../components/SchemeCard";
import { Link } from "react-router-dom";

function SavedPage({ savedSchemesList, onToggleSave, onCheckDetail }) {
  return (
    <section className="min-h-screen py-12 bg-gray-50 dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center space-x-2 bg-orange-50 dark:bg-orange-950/40 border border-orange-100 dark:border-orange-900/50 text-orange-700 dark:text-orange-350 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-4">
            📌 Saved Opportunities
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            Your Bookmarked Schemes
          </h1>
          <p className="text-gray-600 dark:text-neutral-400 mt-2 text-sm">
            Access your saved benefits, review checklist guidelines, and proceed with active applications.
          </p>
        </div>

        {/* Saved Schemes Grid */}
        {savedSchemesList.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {savedSchemesList.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                isSaved={true}
                onToggleSave={onToggleSave}
                onCheckDetail={onCheckDetail}
                variant="saved"
              />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-neutral-900 rounded-3xl p-12 text-center border border-gray-200 dark:border-neutral-800 max-w-xl mx-auto shadow-xl">
            <div className="bg-orange-50 dark:bg-neutral-800 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-orange-600 dark:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No bookmarked schemes yet</h4>
            <p className="text-sm text-gray-500 dark:text-neutral-400 mb-6">
              Explore the catalog of over 180+ welfare schemes and bookmark the ones that fit your profile.
            </p>
            <Link
              to="/schemes"
              className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-xl transition duration-200 shadow-md cursor-pointer"
            >
              Browse Catalog
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default SavedPage;
