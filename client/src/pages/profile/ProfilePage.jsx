import PageHeader from "../../components/common/PageHeader";
import { useAuth } from "../../context/AuthContext";

function ProfilePage() {
  const { user } = useAuth();
  return (
    <section>
      <PageHeader eyebrow="Profile" title="Citizen profile" />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <pre className="rounded-2xl bg-white p-5 shadow-sm">{JSON.stringify(user, null, 2)}</pre>
      </div>
    </section>
  );
}

export default ProfilePage;
