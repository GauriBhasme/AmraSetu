import PageHeader from "../../components/common/PageHeader";
import StatusBadge from "../../components/common/StatusBadge";
import { api } from "../../api/resourceApi";
import { useApiResource } from "../../hooks/useApiResource";

function MyComplaintsPage() {
  const { data: complaints, loading, error } = useApiResource(() => api.complaints.mine(), [], []);

  return (
    <section>
      <PageHeader eyebrow="My Complaints" title="Track submitted complaints" backTo="/complaints" />
      <div className="mx-auto max-w-5xl px-4 py-8">
        {error && <p className="rounded-xl bg-amber-50 p-4 font-bold text-amber-800">{error}</p>}
        {loading && <p className="font-bold">Loading complaints...</p>}
        <div className="space-y-4">
          {complaints.map((complaint) => (
            <article key={complaint.id} className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-black">{complaint.title}</h2>
                <StatusBadge status={complaint.status || "pending"} />
              </div>
              <p className="mt-2 text-sm text-gray-600">{complaint.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyComplaintsPage;
