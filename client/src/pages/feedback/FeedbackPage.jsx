import { useState } from "react";
import PageHeader from "../../components/common/PageHeader";
import { api } from "../../api/resourceApi";

function FeedbackPage() {
  const [form, setForm] = useState({ rating: 5, comment: "", feedback_type: "general", is_anonymous: false });
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api.feedback.create(form);
      setMessage("Thank you for your feedback.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section>
      <PageHeader eyebrow="Feedback" title="Help improve AmraSetu" />
      <form onSubmit={submit} className="mx-auto max-w-2xl space-y-4 px-4 py-8">
        <select value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} className="w-full rounded-xl border p-3 font-semibold">
          {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}
        </select>
        <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="min-h-32 w-full rounded-xl border p-3 font-semibold" placeholder="Your feedback" />
        <button className="rounded-xl bg-orange-600 px-5 py-3 font-black text-white">Submit Feedback</button>
        {message && <p className="font-bold">{message}</p>}
      </form>
    </section>
  );
}

export default FeedbackPage;
