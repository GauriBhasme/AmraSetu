import { Link, useSearchParams } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import { api } from "../../api/resourceApi";
import { useApiResource } from "../../hooks/useApiResource";
import { initialSchemes } from "../../services/schemeService";

const fallbackSchemes = initialSchemes.map((scheme) => ({
  id: scheme.id,
  title: scheme.title,
  description: scheme.description,
  category: scheme.category,
  benefits: scheme.benefit,
  departments: { name: scheme.ministry },
}));

function SchemesPage() {
  const [params] = useSearchParams();
  const category = params.get("category") || "";
  const { data: schemes, loading, error } = useApiResource(
    () => api.schemes.list({ category, is_active: true, sort: "latest" }),
    [category],
    fallbackSchemes
  );

  return (
    <section className="bg-gray-50">
      <PageHeader
        eyebrow="Welfare Schemes"
        title="Explore government schemes"
        description="Browse active schemes, benefits, eligibility details, and department contacts."
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {error && <p className="mb-4 rounded-xl bg-amber-50 p-4 text-sm font-bold text-amber-800">Showing local scheme data while API is unavailable.</p>}
        {loading ? <p className="font-bold text-gray-500">Loading schemes...</p> : null}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {schemes.map((scheme) => (
            <article key={scheme.id} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg">
              <p className="text-xs font-black uppercase tracking-wide text-orange-600">{scheme.category || "Scheme"}</p>
              <h2 className="mt-3 text-xl font-black text-gray-950">{scheme.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">{scheme.description}</p>
              <p className="mt-4 text-sm font-bold text-gray-900">{scheme.departments?.name}</p>
              <Link to={`/schemes/${scheme.id}`} className="mt-5 inline-flex rounded-xl bg-orange-600 px-4 py-2 text-sm font-black text-white">
                View Details
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SchemesPage;
