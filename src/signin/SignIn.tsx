import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";
import { ORGANISER_LABEL } from "../data";

export default function SignIn() {
  const navigate = useNavigate();
  return (
    <main className="sign-in">
      <div className="card sign-in-card">
        <Wordmark />
        <h1>Sign in to Bash</h1>
        <button type="button" className="btn-primary" onClick={() => navigate("/platform")}>
          Sign in as {ORGANISER_LABEL}
        </button>
      </div>
      <p>
        <Link to="/" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to the Site
        </Link>
      </p>
    </main>
  );
}
