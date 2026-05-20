import PageHeader from "../../components/common/PageHeader";

function ForgotPasswordPage() {
  return (
    <section>
      <PageHeader eyebrow="Account Recovery" title="Forgot password" />
      <div className="mx-auto max-w-md px-4 py-8">
        <input className="w-full rounded-xl border p-3 font-semibold" placeholder="Enter your email" />
        <button className="mt-4 w-full rounded-xl bg-orange-600 px-5 py-3 font-black text-white">Send reset link</button>
      </div>
    </section>
  );
}

export default ForgotPasswordPage;
