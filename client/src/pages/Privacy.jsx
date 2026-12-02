import { Link } from "react-router-dom";

const CONTACT = "harmonmoindi@gmail.com"; // replace with an address you check

export default function Privacy() {
  return (
    <main className="auth">
      <article className="auth-card privacy">
        <h1>KEROMA</h1>
        <p className="tagline">Privacy note</p>

        <p>
          Keroma is a personal project that is currently in a testing period.
          Here is, in plain words, what happens with your information.
        </p>

        <h2>What I keep</h2>
        <p>
          Your email address and your password. The password is stored in a
          scrambled form that I cannot read. If you send feedback, the message
          and your optional star rating are saved with your account.
        </p>

        <h2>What it is used for</h2>
        <p>
          Logging you in, sending you a password reset email when you ask for
          one, and improving the app. I don't sell your information, and there
          are no ads.
        </p>

        <h2>Who handles it</h2>
        <p>
          Only I can read your feedback and see which emails have accounts. The
          app runs on services that store or process data on my behalf: Vercel
          (the website), Render (the server), Neon (the database), Cloudinary
          (the photos) and Brevo (password reset emails).
        </p>

        <h2>On your device</h2>
        <p>
          Your browser keeps a login token and a saved copy of the app so it
          opens quickly.
        </p>

        <h2>Deleting your data</h2>
        <p>
          You can delete your account and your feedback yourself: open{" "}
          <b>Account</b> on the main screen and choose <b>Delete my account</b>. You can
          also email me at <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <Link to="/login">← Back</Link>
      </article>
    </main>
  );
}