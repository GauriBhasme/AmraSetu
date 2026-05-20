import { Link } from "react-router-dom";

function PageHeader({ eyebrow, title, description, backTo = "/", action = null }) {
  return (
    <div className="bg-gradient-to-br from-orange-700 via-orange-600 to-emerald-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to={backTo} className="mb-6 inline-flex rounded-full border border-white/30 px-4 py-2 text-sm font-black">
          Back
        </Link>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {eyebrow && <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-100">{eyebrow}</p>}
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1>
            {description && <p className="mt-4 max-w-2xl text-sm leading-6 text-orange-50/90">{description}</p>}
          </div>
          {action}
        </div>
      </div>
    </div>
  );
}

export default PageHeader;
