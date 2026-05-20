import { useState } from "react";
import PageHeader from "../../components/common/PageHeader";
import { api } from "../../api/resourceApi";

function CreateComplaintPage() {
  const [form, setForm] = useState({ title: "", description: "", department_id: "", category: "General", priority: "medium", address: "" });
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.complaints.create(form);
      setMessage("Complaint submitted successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section>
      <PageHeader eyebrow="Create Complaint" title="Report a public service issue" backTo="/complaints" />
      <form onSubmit={submit} className="mx-auto max-w-3xl space-y-4 px-4 py-8">
        {["title", "department_id", "category", "address"].map((field) => (
          <input key={field} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} placeholder={field.replace("_", " ")} className="w-full rounded-xl border border-gray-200 p-3 font-semibold" />
        ))}
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="min-h-32 w-full rounded-xl border border-gray-200 p-3 font-semibold" />
        <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="w-full rounded-xl border border-gray-200 p-3 font-semibold">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button className="rounded-xl bg-orange-600 px-5 py-3 font-black text-white">Submit Complaint</button>
        {message && <p className="font-bold text-gray-700">{message}</p>}
      </form>
    </section>
  );
}

export default CreateComplaintPage;
