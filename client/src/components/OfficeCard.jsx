import React, { useMemo } from "react";

const DEPARTMENT_IMAGE_SETS = {
  Health: [
    "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce8?auto=format&fit=crop&w=600&q=80",
  ],

  Agriculture: [
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c3a9?auto=format&fit=crop&w=600&q=80",
  ],

  Education: [
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80",
  ],

  "Women Welfare": [
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  ],

  "Social Welfare": [
    "https://images.unsplash.com/photo-1523475496153-3d6cc132aa61?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1469571486040-7a9b13de3d67?auto=format&fit=crop&w=600&q=80",
  ],

  Revenue: [
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=600&q=80",
  ],

  Default: [
    "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
  ],
};

const getOfficeValue = (
  office,
  keys,
  fallback = ""
) => {
  const value = keys
    .map((key) => office?.[key])
    .find(
      (item) =>
        item !== undefined &&
        item !== null &&
        `${item}`.trim()
    );

  return value || fallback;
};

export default function OfficeCard({
  office,
  userLocation = null,
  highlighted = false,
  onViewDetails = () => {},
}) {
  const departmentLabel = getOfficeValue(
    office,
    [
      "Department",
      "Department Name",
      "Assigned Category",
      "department",
      "category",
    ],
    "Public Service"
  );

  const officeName = getOfficeValue(
    office,
    ["Office Name", "name", "title"],
    "Unnamed Office"
  );

  const officeAddress = getOfficeValue(
    office,
    ["Address", "address", "location"],
    "Address not available"
  );

  const contactNumber = getOfficeValue(
    office,
    ["Contact Number", "contact_phone", "phone"],
    "Phone unavailable"
  );

  const officeType = getOfficeValue(
    office,
    [
      "Office Type",
      "Type",
      "Office Category",
    ],
    "Government Office"
  );

  const departmentLower =
    departmentLabel.toLowerCase();

  const imageUrl = useMemo(() => {
    let imageSet =
      DEPARTMENT_IMAGE_SETS.Default;

    if (
      departmentLower.includes("health") ||
      departmentLower.includes("medical")
    ) {
      imageSet =
        DEPARTMENT_IMAGE_SETS.Health;
    } else if (
      departmentLower.includes(
        "agriculture"
      ) ||
      departmentLower.includes("farm")
    ) {
      imageSet =
        DEPARTMENT_IMAGE_SETS.Agriculture;
    } else if (
      departmentLower.includes(
        "education"
      ) ||
      departmentLower.includes("school")
    ) {
      imageSet =
        DEPARTMENT_IMAGE_SETS.Education;
    } else if (
      departmentLower.includes("women")
    ) {
      imageSet =
        DEPARTMENT_IMAGE_SETS[
          "Women Welfare"
        ];
    } else if (
      departmentLower.includes("social")
    ) {
      imageSet =
        DEPARTMENT_IMAGE_SETS[
          "Social Welfare"
        ];
    } else if (
      departmentLower.includes("revenue")
    ) {
      imageSet =
        DEPARTMENT_IMAGE_SETS.Revenue;
    }

    const randomIndex =
      officeName.length %
      imageSet.length;

    return imageSet[randomIndex];
  }, [departmentLower, officeName]);

  const services = useMemo(() => {
    const raw =
      office["Services Provided"] || "";

    return raw
      .split(/[,;•\n]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [office]);

  const summaryServices =
    services.slice(0, 3);

  return (
    <article
      className={`group overflow-hidden rounded-3xl border transition duration-300 hover:-translate-y-1 ${
        highlighted
          ? "border-orange-500 ring-2 ring-orange-500/30 bg-neutral-950 shadow-xl"
          : "border-slate-200 bg-white shadow-lg hover:shadow-2xl dark:border-neutral-800 dark:bg-neutral-900"
      }`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={officeName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-orange-300">
            {departmentLabel}
          </p>

          <h2 className="mt-1 text-xl font-bold text-white line-clamp-2">
            {officeName}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-700 dark:bg-orange-500/15 dark:text-orange-200">
            {departmentLabel}
          </span>

          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            {officeType}
          </span>
        </div>

        {/* Address */}
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-neutral-950/80">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-neutral-500">
            Address
          </p>

          <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
            {officeAddress}
          </p>
        </div>

        {/* Contact */}
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-neutral-950/80">
          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-neutral-500">
            Contact
          </p>

          <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
            {contactNumber}
          </p>
        </div>

        {/* Distance */}
        {userLocation &&
          office.distance !== undefined && (
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4 dark:border-orange-500/30 dark:bg-orange-500/10">
              <p className="text-xs uppercase tracking-[0.18em] text-orange-700 dark:text-orange-300">
                Distance from you
              </p>

              <p className="mt-2 text-lg font-bold text-orange-900 dark:text-orange-100">
                {office.distance} km
              </p>
            </div>
          )}

        {/* Services */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/80">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Services
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {summaryServices.length > 0 ? (
              summaryServices.map(
                (service, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm dark:bg-neutral-900 dark:text-neutral-200"
                  >
                    {service}
                  </span>
                )
              )
            ) : (
              <span className="text-sm text-slate-500 dark:text-neutral-400">
                No service details available
              </span>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              onViewDetails(office)
            }
            className="flex-1 rounded-2xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            View Details
          </button>

          {contactNumber !==
            "Phone unavailable" && (
            <a
              href={`tel:${contactNumber.replace(
                /\s+/g,
                ""
              )}`}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-orange-300 hover:text-orange-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
            >
              Call
            </a>
          )}
        </div>
      </div>
    </article>
  );
}