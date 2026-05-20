import { useParams } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import { api } from "../../api/resourceApi";
import { useApiResource } from "../../hooks/useApiResource";
import { initialSchemes } from "../../services/schemeService";

function SchemeDetailsPage() {
  const { id } = useParams();
  const fallback = initialSchemes.filter((scheme) => String(scheme.id) === String(id));
  const { data, loading } = useApiResource(() => api.schemes.get(id), [id], fallback);
  const scheme = Array.isArray(data) ? data[0] : data;

  if (loading) return <p className="p-8 font-bold">Loading scheme...</p>;

  return (
    <section className="bg-gray-50">
      <PageHeader eyebrow="Scheme Details" title={scheme?.title || "Scheme"} backTo="/schemes" />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <p className="text-sm leading-7 text-gray-700">{scheme?.description}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Info title="Eligibility" value={scheme?.eligibility_criteria || scheme?.eligibility || "Check official guidelines."} />
            <Info title="Benefits" value={scheme?.benefits || scheme?.benefit || "Benefits vary by scheme."} />
            <Info title="Department" value={scheme?.departments?.name || scheme?.ministry} />
            <Info title="Contact" value={scheme?.contact_phone || scheme?.contact_email || "Not available"} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ title, value }) {
  return (
    <div className="rounded-xl bg-gray-50 p-4">
      <p className="text-xs font-black uppercase tracking-wide text-gray-500">{title}</p>
      <p className="mt-2 text-sm font-bold text-gray-950">{typeof value === "string" ? value : JSON.stringify(value)}</p>
    </div>
  );
}

export default SchemeDetailsPage;
