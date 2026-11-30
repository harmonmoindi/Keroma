import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { deleteAccount } from "../data/api";

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleDelete(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await deleteAccount(password);
      logout();
      navigate("/goodbye", { replace: true });
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Can't reach the server. Please try again."
          : err.message
      );
      setBusy(false);
    }
  }

  function cancel() {
    setConfirming(false);
    setPassword("");
    setError("");
  }

  return (
    <main className="auth">
      <div className="auth-card">
        <h1>KEROMA</h1>
        <p className="tagline">Your account</p>
        <p className="account-email">{user?.email}</p>

        {!confirming ? (
          <button
            type="button"
            className="danger-link"
            onClick={() => setConfirming(true)}
          >
            Delete my account
          </button>
        ) : (
          <form className="stack" onSubmit={handleDelete}>
            <p className="auth-error">
              This permanently deletes your account and any feedback you sent.
              It can't be undone.
            </p>

            <label>
              Enter your password to confirm
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </label>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button className="cta danger" type="submit" disabled={busy}>
              {busy ? "Deleting…" : "Permanently delete my account"}
            </button>
            <button type="button" className="link-btn" onClick={cancel}>
              Cancel
            </button>
          </form>
        )}

        <Link to="/categories">← Back</Link>
      </div>
    </main>
  );
}