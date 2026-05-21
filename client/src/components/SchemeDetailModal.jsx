import React from "react";

function SchemeDetailModal({
  activeSchemeDetail,
  setActiveSchemeDetail,
}) {

  if (!activeSchemeDetail) return null;

  const handleProceedApply = () => {
    alert(
      "Redirecting to the official Welfare Application Portal."
    );
  };

  // Convert documents string to array
  const documents =
    activeSchemeDetail[
      "Required Documents"
    ]
      ?.split(",")
      ?.map((doc) => doc.trim()) || [];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">

      <div className="bg-white dark:bg-neutral-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 dark:border-neutral-800">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-6 rounded-t-3xl flex justify-between items-start">

          <div>

            <span className="bg-white/20 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white border border-white/20 block w-max mb-2">

              {
                activeSchemeDetail[
                  "Assigned Category"
                ]
              }

            </span>

            <h3 className="text-xl sm:text-2xl font-black leading-snug">

              {
                activeSchemeDetail[
                  "Scheme Name"
                ]
              }

            </h3>

            <span className="text-xs font-semibold text-orange-100 mt-1 block">

              {
                activeSchemeDetail[
                  "Scheme Type"
                ]
              }

            </span>

          </div>

          <button
            onClick={() =>
              setActiveSchemeDetail(
                null
              )
            }
            className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition text-white"
          >

            ✕

          </button>

        </div>

        {/* BODY */}
        <div className="p-6 sm:p-8 space-y-6 text-gray-800 dark:text-neutral-200">

          {/* BENEFITS */}
          <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl p-4">

            <span className="block text-xs uppercase font-extrabold text-emerald-800 dark:text-emerald-400 tracking-wider mb-1">

              Government Benefits

            </span>

            <p className="text-lg font-black text-emerald-950 dark:text-emerald-300">

              {
                activeSchemeDetail[
                  "Benefits of Scheme"
                ]
              }

            </p>

          </div>

          {/* ELIGIBILITY */}
          <div className="space-y-2">

            <h4 className="text-sm font-bold uppercase tracking-widest">

              Eligibility Criteria

            </h4>

            <p className="text-gray-600 dark:text-neutral-400 text-sm leading-relaxed">

              {
                activeSchemeDetail[
                  "Eligibility Criteria"
                ]
              }

            </p>

          </div>

          {/* DOCUMENTS */}
          <div className="space-y-3 border-t border-gray-100 dark:border-neutral-800 pt-4">

            <h4 className="text-sm font-bold uppercase tracking-widest">

              Required Documents

            </h4>

            <ul className="grid gap-2 sm:grid-cols-2">

              {documents.map(
                (doc, idx) => (
                  <li
                    key={idx}
                    className="flex items-center space-x-2 text-sm text-gray-600 dark:text-neutral-350"
                  >

                    <span>
                      ✅
                    </span>

                    <span>
                      {doc}
                    </span>

                  </li>
                )
              )}

            </ul>

          </div>

        </div>

        {/* FOOTER */}
        <div className="bg-gray-50 dark:bg-neutral-900 border-t border-gray-100 dark:border-neutral-850 px-6 py-4 rounded-b-3xl flex flex-col sm:flex-row gap-3 justify-end">

          <button
            onClick={() =>
              setActiveSchemeDetail(
                null
              )
            }
            className="w-full sm:w-auto bg-white dark:bg-neutral-950 hover:bg-gray-100 text-gray-700 font-bold border border-gray-200 px-6 py-3 rounded-xl transition"
          >

            Close

          </button>

          <button
            onClick={
              handleProceedApply
            }
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-3 rounded-xl shadow-md"
          >

            Proceed to Apply

          </button>

        </div>

      </div>

    </div>
  );
}

export default SchemeDetailModal;