import PageHeader from "../../components/common/PageHeader";
import { api } from "../../api/resourceApi";
import { useApiResource } from "../../hooks/useApiResource";

function NotificationsPage() {
  const { data: notifications, loading, error } = useApiResource(() => api.notifications.list(), [], []);
  return (
    <section>
      <PageHeader eyebrow="Notifications" title="Alerts and updates" />
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-8">
        {loading && <p className="font-bold">Loading notifications...</p>}
        {error && <p className="font-bold text-amber-700">{error}</p>}
        {notifications.map((item) => (
          <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-black">{item.title}</h2>
            <p className="mt-2 text-sm text-gray-600">{item.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NotificationsPage;
