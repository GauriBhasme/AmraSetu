import React, { useEffect, useMemo, useState } from "react";

const DEPARTMENT_IMAGE_SETS = {
  Health: [
    "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce8?auto=format&fit=crop&w=1100&q=85",
    "/office-health.svg",
  ],
  Agriculture: [
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c3a9?auto=format&fit=crop&w=1100&q=85",
    "/office-agriculture.svg",
  ],
  Police: [
    "https://images.unsplash.com/photo-1529421308406-2c6508191fd4?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1581092330842-358967f24b65?auto=format&fit=crop&w=1100&q=85",
    "/office-police.svg",
  ],
  Transport: [
    "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1100&q=85",
    "/office-transport.svg",
  ],
  Welfare: [
    "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1100&q=85",
    "/office-public-service.svg",
  ],
  "Women & Child": [
    "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=85",
    "/office-women-child.svg",
  ],
  Education: [
    "https://images.unsplash.com/photo-1509062522246-3755975927d7?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1100&q=85",
    "/office-education.svg",
  ],
  "Women Welfare": [
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=85",
    "/office-women-welfare.svg",
  ],
  "Social Welfare": [
    "https://images.unsplash.com/photo-1523475496153-3d6cc132aa61?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1469571486040-7a9b13de3d67?auto=format&fit=crop&w=1100&q=85",
    "/office-social-welfare.svg",
  ],
  "Senior Citizen": [
    "https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1100&q=85",
    "/office-senior-citizen.svg",
  ],
  Revenue: [
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1100&q=85",
    "/office-revenue.svg",
  ],
  Municipal: [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
    "/office-public-service.svg",
  ],
  Business: [
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1100&q=85",
    "/office-public-service.svg",
  ],
  Employment: [
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1100&q=85",
    "/office-public-service.svg",
  ],
  Default: [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85",
    "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1100&q=85",
    "/office-public-service.svg",
  ],
};

const rotateImages = (images, seedText) => {
  const realImages = images.filter((image) => !image.endsWith(".svg"));
  const fallbackImages = images.filter((image) => image.endsWith(".svg"));
  const orderedRealImages =
    realImages.length > 0
      ? [
          ...realImages.slice(seedText.length % realImages.length),
          ...realImages.slice(0, seedText.length % realImages.length),
        ]
      : [];

  return [...orderedRealImages, ...fallbackImages];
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
  onOpenDetail,
}) {
  const onDetailAction =
    onViewDetails || onOpenDetail || (() => {});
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
  const officeTypeLower =
    officeType.toLowerCase();

  const categoryImages = useMemo(() => {
    let imageSet = DEPARTMENT_IMAGE_SETS.Default;
    const categoryText = `${departmentLower} ${officeTypeLower} ${officeName.toLowerCase()}`;
    const hasWomen = categoryText.includes("women");
    const hasChild = categoryText.includes("child");
    const hasSocial = categoryText.includes("social");
    const hasWelfare = categoryText.includes("welfare");
    const hasSenior =
      categoryText.includes("senior") ||
      categoryText.includes("elder") ||
      categoryText.includes("old age");

    if (
      categoryText.includes("health") ||
      categoryText.includes("medical") ||
      categoryText.includes("hospital")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Health;
    } else if (
      categoryText.includes("police") ||
      categoryText.includes("law enforcement")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Police;
    } else if (
      categoryText.includes("transport") ||
      categoryText.includes("traffic") ||
      categoryText.includes("rto")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Transport;
    } else if (hasWomen && hasChild) {
      imageSet = DEPARTMENT_IMAGE_SETS["Women & Child"];
    } else if (hasWomen) {
      imageSet = DEPARTMENT_IMAGE_SETS["Women Welfare"];
    } else if (hasChild) {
      imageSet = DEPARTMENT_IMAGE_SETS["Women & Child"];
    } else if (hasSocial) {
      imageSet = DEPARTMENT_IMAGE_SETS["Social Welfare"];
    } else if (hasSenior) {
      imageSet = DEPARTMENT_IMAGE_SETS["Senior Citizen"];
    } else if (hasWelfare) {
      imageSet = DEPARTMENT_IMAGE_SETS.Welfare;
    } else if (
      categoryText.includes("agriculture") ||
      categoryText.includes("farm") ||
      categoryText.includes("rural")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Agriculture;
    } else if (
      categoryText.includes("education") ||
      categoryText.includes("school") ||
      categoryText.includes("college")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Education;
    } else if (
      categoryText.includes("revenue") ||
      categoryText.includes("collector") ||
      categoryText.includes("administration")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Revenue;
    } else if (
      categoryText.includes("municipal") ||
      categoryText.includes("urban") ||
      categoryText.includes("corporation")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Municipal;
    } else if (
      categoryText.includes("business") ||
      categoryText.includes("entrepreneur") ||
      categoryText.includes("industry")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Business;
    } else if (
      categoryText.includes("employment") ||
      categoryText.includes("skill") ||
      categoryText.includes("labour") ||
      categoryText.includes("labor")
    ) {
      imageSet = DEPARTMENT_IMAGE_SETS.Employment;
    }

    return Array.from(new Set([
      ...rotateImages(imageSet, officeName),
      ...rotateImages(DEPARTMENT_IMAGE_SETS.Default, officeName),
    ].filter(Boolean)));
  }, [departmentLower, officeName, officeTypeLower]);

  const officeImage = getOfficeValue(
    office,
    [
      "image",
      "image_url",
      "imageUrl",
      "picture",
      "photo",
      "Office Image",
    ],
    ""
  );

  const imageCandidates = useMemo(
    () =>
      Array.from(
        new Set(
          [
            officeImage?.trim(),
            ...categoryImages,
            DEPARTMENT_IMAGE_SETS.Default[0],
          ].filter(Boolean)
        )
      ),
    [categoryImages, officeImage]
  );

  const initialImageUrl =
    imageCandidates[0] || DEPARTMENT_IMAGE_SETS.Default[0];

  const [currentImage, setCurrentImage] = useState(
    initialImageUrl
  );
  const [imageCandidateIndex, setImageCandidateIndex] =
    useState(0);
  const [previewActive, setPreviewActive] = useState(false);

  useEffect(() => {
    setCurrentImage(initialImageUrl);
    setImageCandidateIndex(0);
  }, [initialImageUrl]);

  const handleImageError = () => {
    const nextIndex = imageCandidateIndex + 1;
    const nextImage = imageCandidates[nextIndex];

    if (nextImage) {
      setImageCandidateIndex(nextIndex);
      setCurrentImage(nextImage);
      return;
    }

    if (currentImage !== DEPARTMENT_IMAGE_SETS.Default[0]) {
      setCurrentImage(DEPARTMENT_IMAGE_SETS.Default[0]);
    }
  };

  useEffect(() => {
    if (!previewActive || imageCandidates.length < 2) {
      return undefined;
    }

    const previewTimer = window.setInterval(() => {
      setImageCandidateIndex((currentIndex) => {
        const nextIndex =
          (currentIndex + 1) % imageCandidates.length;
        setCurrentImage(imageCandidates[nextIndex]);
        return nextIndex;
      });
    }, 2600);

    return () => window.clearInterval(previewTimer);
  }, [imageCandidates, previewActive]);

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
  const isIllustration = currentImage.endsWith(".svg");

  return (
    <article
      onMouseEnter={() => setPreviewActive(true)}
      onMouseLeave={() => setPreviewActive(false)}
      onFocus={() => setPreviewActive(true)}
      onBlur={() => setPreviewActive(false)}
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-700/20 bg-slate-950 text-white shadow-2xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.22)] ${
        highlighted
          ? "border-orange-500 ring-2 ring-orange-500/30 bg-slate-950 shadow-xl"
          : "dark:border-neutral-800"
      }`}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-slate-100 via-white to-orange-50 sm:h-72">
        <img
          src={currentImage}
          alt={officeName}
          onError={handleImageError}
          loading="lazy"
          className={`h-full w-full transition duration-700 ease-out group-hover:scale-105 group-hover:-translate-y-1 ${
            isIllustration
              ? "object-contain p-5"
              : "object-cover"
          }`}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/78 via-slate-950/10 to-transparent" />
        <div className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 skew-x-[-18deg] bg-white/20 opacity-0 blur-sm transition duration-700 group-hover:left-full group-hover:opacity-100" />

        <div className="absolute bottom-0 left-0 right-0 space-y-2 p-5">
          <p className="inline-block max-w-full rounded-full border border-white/20 bg-slate-950/70 px-3 py-1 text-[10px] font-bold uppercase leading-relaxed tracking-[0.12em] text-orange-200 shadow-lg shadow-slate-950/25 backdrop-blur-md sm:text-[11px]">
            {departmentLabel}
          </p>

          <h2 className="rounded-2xl border border-white/15 bg-slate-950/60 px-3 py-2 text-xl font-bold leading-snug text-white shadow-lg shadow-slate-950/25 backdrop-blur-md line-clamp-2">
            {officeName}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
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
              onDetailAction(office)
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
