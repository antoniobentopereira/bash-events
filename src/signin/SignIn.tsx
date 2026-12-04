import { useNavigate } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";
import { ORGANISER_LABEL } from "../data";
import { BackLink } from "../ui/BackLink";

export default function SignIn() {
  const navigate = useNavigate();
  return (
    <main className="sign-in">
      <div className="sign-in-card">
        <Wordmark onDark />
        <h1>Sign in to Bash</h1>
        <button type="button" className="btn-primary" onClick={() => navigate("/platform")}>
          Sign in as {ORGANISER_LABEL}
        </button>
      </div>
      <BackLink to="/">Back to the Site</BackLink>
    </main>
  );
}
