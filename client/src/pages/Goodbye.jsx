import { Link } from "react-router-dom";

export default function Goodbye() {
  return (
    <main className="auth">
      <div className="auth-card">
        <h1>KEROMA</h1>
        <p className="auth-message">Your account has been deleted.</p>
        <p className="tagline">Thank you for trying Keroma.</p>
        <Link to="/" className="cta">
          Back to start
        </Link>
      </div>
    </main>
  );
}