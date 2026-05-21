import React from "react";

const getSchemeValue = (scheme, keys, fallback = "") => {
  const value = keys
    .map((key) => scheme?.[key])
    .find((item) => item !== undefined && item !== null && `${item}`.trim());

  return value || fallback;
};

const getOfficialPortalUrl = (scheme) => {
  const rawUrl = getSchemeValue(scheme, [
    "official_website",
    "officialWebsite",
    "officialWebsiteUrl",
    "application_url",
    "application_link",
    "apply_link",
    "apply_url",
    "portal_url",
    "website",
    "Official Website",
    "Official Website Link",
    "Official Portal",
    "Official Portal Link",
    "Application URL",
    "Application Link",
    "Apply Link",
    "Apply Online Link",
    "Portal URL",
    "Website",
    "URL",
    "Link",
  ]);

  const trimmedUrl = `${rawUrl}`.trim();

  if (!trimmedUrl || trimmedUrl === "#") {
    return "";
  }

  if (/^https?:\/\//i.test(trimmedUrl)) {
    return trimmedUrl;
  }

  return `https://${trimmedUrl.replace(/^\/+/, "")}`;
};

function SchemeDetailModal({
  activeSchemeDetail,
  setActiveSchemeDetail,
}) {
  if (!activeSchemeDetail) return null;

  const officialPortalUrl = getOfficialPortalUrl(activeSchemeDetail);

  const assignedCategory = getSchemeValue(activeSchemeDetail, [
    "Assigned Category",
    "category",
  ]);

  const schemeName = getSchemeValue(activeSchemeDetail, [
    "Scheme Name",
    "title",
    "name",
  ]);

  const schemeType = getSchemeValue(activeSchemeDetail, [
    "Scheme Type",
    "type",
    "category",
  ]);

  const benefits = getSchemeValue(activeSchemeDetail, [
    "Benefits of Scheme",
    "benefits",
    "description",
  ]);

  const eligibilityCriteria = getSchemeValue(activeSchemeDetail, [
    "Eligibility Criteria",
    "eligibility_criteria",
  ]);

  const documentsValue = getSchemeValue(activeSchemeDetail, [
    "Required Documents",
    "documents_required",
  ]);

  const documents = Array.isArray(documentsValue)
    ? documentsValue
    : documentsValue
        .split(",")
        .map((doc) => doc.trim())
        .filter(Boolean);

  const handleProceedApply = () => {
    if (!officialPortalUrl) {
      alert("Official application portal is not available for this scheme yet.");
      return;
    }

    const openedWindow = window.open(officialPortalUrl, "_blank");

    if (openedWindow) {
      openedWindow.opener = null;
    } else {
      window.location.assign(officialPortalUrl);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gray-100 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-start justify-between rounded-t-3xl bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-6 text-white">
          <div>
            <span className="mb-2 block w-max rounded-full border border-white/20 bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {assignedCategory || "Scheme"}
            </span>

            <h3 className="text-xl font-black leading-snug sm:text-2xl">
              {schemeName || "Government scheme"}
            </h3>

            <span className="mt-1 block text-xs font-semibold text-orange-100">
              {schemeType || "Official program"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveSchemeDetail(null)}
            className="rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Close scheme details"
          >
            X
          </button>
        </div>

        <div className="space-y-6 p-6 text-gray-800 dark:text-neutral-200 sm:p-8">
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/20">
            <span className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
              Government Benefits
            </span>

            <p className="text-lg font-black text-emerald-950 dark:text-emerald-300">
              {benefits || "Benefit details are not available."}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-widest">
              Eligibility Criteria
            </h4>

            <p className="text-sm leading-relaxed text-gray-600 dark:text-neutral-400">
              {eligibilityCriteria || "Eligibility details are not available."}
            </p>
          </div>

          <div className="space-y-3 border-t border-gray-100 pt-4 dark:border-neutral-800">
            <h4 className="text-sm font-bold uppercase tracking-widest">
              Required Documents
            </h4>

            {documents.length > 0 ? (
              <ul className="grid gap-2 sm:grid-cols-2">
                {documents.map((doc, idx) => (
                  <li
                    key={`${doc}-${idx}`}
                    className="flex items-center space-x-2 text-sm text-gray-600 dark:text-neutral-300"
                  >
                    <span className="text-orange-600">OK</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500 dark:text-neutral-400">
                Document details are not available.
              </p>
            )}
          </div>

          {officialPortalUrl && (
            <div className="rounded-2xl border border-orange-100 bg-orange-50 p-4 dark:border-orange-500/20 dark:bg-orange-500/10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700 dark:text-orange-300">
                Official portal
              </p>
              <p className="mt-2 break-all text-sm font-semibold text-orange-900 dark:text-orange-100">
                {officialPortalUrl}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-end gap-3 rounded-b-3xl border-t border-gray-100 bg-gray-50 px-6 py-4 dark:border-neutral-800 dark:bg-neutral-900 sm:flex-row">
          <button
            type="button"
            onClick={() => setActiveSchemeDetail(null)}
            className="w-full rounded-xl border border-gray-200 bg-white px-6 py-3 font-bold text-gray-700 transition hover:bg-gray-100 dark:bg-neutral-950 sm:w-auto"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleProceedApply}
            disabled={!officialPortalUrl}
            className={`w-full rounded-xl px-8 py-3 font-bold text-white shadow-md transition sm:w-auto ${
              officialPortalUrl
                ? "bg-orange-600 hover:bg-orange-700"
                : "cursor-not-allowed bg-gray-400"
            }`}
            title={officialPortalUrl || "Official portal link not available"}
          >
            Proceed to Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default SchemeDetailModal;
