import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Wordmark } from "../brand/Wordmark";
import { ORGANISER_LABEL } from "../data";
import { BackLink } from "../ui/BackLink";

export default function SignIn() {
  const navigate = useNavigate();
  // Fetch the Platform's code while Ana reads this screen, so signing in opens it at once (audit 4c N9).
  useEffect(() => {
    void import("../platform/PlatformRoutes");
  }, []);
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
