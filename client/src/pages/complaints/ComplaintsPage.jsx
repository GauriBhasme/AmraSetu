import { Link } from "react-router-dom";
import PageHeader from "../../components/common/PageHeader";

function ComplaintsPage() {
  return (
    <section>
      <PageHeader eyebrow="Complaints" title="Complaint services" description="Register, track, and review your public service complaints." />
      <div className="mx-auto grid max-w-5xl gap-5 px-4 py-8 md:grid-cols-2">
        <Link to="/complaints/create" className="rounded-2xl bg-white p-6 font-black shadow-sm">Create Complaint</Link>
        <Link to="/complaints/my-complaints" className="rounded-2xl bg-white p-6 font-black shadow-sm">My Complaints</Link>
      </div>
    </section>
  );
}

export default ComplaintsPage;
