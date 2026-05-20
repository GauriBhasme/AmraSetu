import PageHeader from "../../components/common/PageHeader";

function HelpPage() {
  return (
    <section>
      <PageHeader eyebrow="Help & Support" title="How can we help?" description="Find support for schemes, offices, complaints, account access, and service tracking." />
      <div className="mx-auto grid max-w-5xl gap-5 px-4 py-8 md:grid-cols-3">
        {["Scheme eligibility", "Complaint tracking", "Office contacts"].map((item) => (
          <article key={item} className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-black">{item}</h2>
            <p className="mt-2 text-sm text-gray-600">Contact AmraSetu support or use the relevant module for guided help.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HelpPage;
