import { useState } from "react";
import { Link } from "react-router-dom";
import { updateUserProfile } from "../services/authService";
import { useAuth } from "../hooks/useAuth";

function ProfilePage() {
  const { isGuest, profile, refreshProfile, session, upgradeGuest } = useAuth();
  const [form, setForm] = useState({
    full_name: profile?.full_name || "",
    phone_number: profile?.phone_number || "",
    email: profile?.email || "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      if (isGuest) {
        await upgradeGuest(form);
      } else {
        await updateUserProfile(session.access_token, form);
      }
      await refreshProfile();
      setMessage("Profile updated");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <Link to="/dashboard">Back to dashboard</Link>
        <h1>{isGuest ? "Upgrade guest account" : "Profile"}</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Full name
            <input name="full_name" value={form.full_name} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input name="phone_number" value={form.phone_number} onChange={handleChange} />
          </label>
          {isGuest && (
            <>
              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  minLength={6}
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </label>
            </>
          )}
          {message && <p className="form-success">{message}</p>}
          {error && <p className="form-error">{error}</p>}
          <button type="submit">{isGuest ? "Upgrade account" : "Save profile"}</button>
        </form>
      </section>
    </main>
  );
}

export default ProfilePage;
