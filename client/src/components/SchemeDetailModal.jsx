import React from "react";

function SchemeDetailModal({ activeSchemeDetail, setActiveSchemeDetail }) {
  if (!activeSchemeDetail) return null;

  const handleProceedApply = () => {
    alert("Redirecting to the official Welfare Application Portal. Please have your Aadhaar card ready.");
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 dark:border-neutral-800 transform transition-all animate-scaleUp">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-6 rounded-t-3xl flex justify-between items-start">
          <div>
            <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white border border-white/20 block w-max mb-2">
              {activeSchemeDetail.category} Details
            </span>
            <h3 className="text-xl sm:text-2xl font-black leading-snug">
              {activeSchemeDetail.title}
            </h3>
            <span className="text-xs font-semibold text-orange-100 mt-1 block">
              {activeSchemeDetail.ministry}
            </span>
          </div>
          <button
            onClick={() => setActiveSchemeDetail(null)}
            className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition text-white focus:outline-none cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 text-gray-800 dark:text-neutral-200">
          {/* Highlight Benefit */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl p-4">
            <span className="block text-xs uppercase font-extrabold text-emerald-800 dark:text-emerald-400 tracking-wider mb-1">
              Verified Government Benefit:
            </span>
            <p className="text-lg font-black text-emerald-950 dark:text-emerald-300">
              {activeSchemeDetail.benefit}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">
              About Scheme
            </h4>
            <p className="text-gray-600 dark:text-neutral-400 text-sm leading-relaxed">
              {activeSchemeDetail.description}
            </p>
          </div>

          {/* Eligibility */}
          <div className="space-y-2 border-t border-gray-100 dark:border-neutral-800 pt-4">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">
              Eligibility Criteria
            </h4>
            <div className="bg-orange-50/50 dark:bg-orange-950/10 border border-orange-100/50 dark:border-orange-900/30 rounded-xl p-3 text-sm text-gray-700 dark:text-neutral-350 leading-relaxed flex items-start space-x-2">
              <span className="mt-1">📋</span>
              <span>{activeSchemeDetail.eligibility}</span>
            </div>
          </div>

          {/* Documents Checklist */}
          <div className="space-y-3 border-t border-gray-100 dark:border-neutral-800 pt-4">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest">
              Required Documents Checklist
            </h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {activeSchemeDetail.documents.map((doc, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-neutral-350">
                  <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer Buttons */}
        <div className="bg-gray-50 dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-850 px-6 py-4 rounded-b-3xl flex flex-col sm:flex-row gap-3 justify-end">
          <button
            onClick={() => setActiveSchemeDetail(null)}
            className="w-full sm:w-auto bg-white dark:bg-neutral-950 hover:bg-gray-100 dark:hover:bg-neutral-805 text-gray-700 dark:text-neutral-300 font-bold border border-gray-200 dark:border-neutral-800 px-6 py-3 rounded-xl transition cursor-pointer"
          >
            Close Window
          </button>
          <button
            onClick={handleProceedApply}
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Proceed to Apply</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SchemeDetailModal;
