import { useParams } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";
import { api } from "../../api/resourceApi";
import { useApiResource } from "../../hooks/useApiResource";

function ComplaintDetailsPage() {
  const { id } = useParams();
  const { data, loading, error } = useApiResource(() => api.complaints.get(id), [id], null);

  return (
    <section>
      <PageHeader eyebrow="Complaint Details" title={data?.title || "Complaint"} backTo="/complaints/my-complaints" />
      <div className="mx-auto max-w-4xl px-4 py-8">
        {loading && <p className="font-bold">Loading complaint...</p>}
        {error && <p className="font-bold text-red-700">{error}</p>}
        {data && <pre className="overflow-auto rounded-2xl bg-white p-5 shadow-sm">{JSON.stringify(data, null, 2)}</pre>}
      </div>
    </section>
  );
}

export default ComplaintDetailsPage;
