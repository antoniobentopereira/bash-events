import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import blueprint from "../assets/signin/blueprint-festa.webp";
import { Wordmark } from "../brand/Wordmark";
import { ACTIVE_EVENT } from "../data";
import { BackLink } from "../ui/BackLink";

/*
 * Sign in (critique F23): the Site's night blue with Ana's festa de 15 as a Hero world blueprint behind it (a still
 * made by scripts/hero-stills.mjs), a line saying the visitor signs in as Ana in a demo, and a Site-size button.
 */
export default function SignIn() {
  const navigate = useNavigate();
  // Fetch the Platform's code while Ana reads this screen, so signing in opens it at once (audit 4c N9).
  useEffect(() => {
    void import("../platform/PlatformRoutes");
  }, []);
  return (
    <main className="sign-in">
      <img className="sign-in-blueprint" src={blueprint} alt="" />
      <div className="sign-in-card">
        <Wordmark onDark />
        <h1>Sign in to Bash</h1>
        <p className="sign-in-demo">
          This is a demo: you sign in as Ana, who is planning {ACTIVE_EVENT.name} for {ACTIVE_EVENT.guests} guests in {ACTIVE_EVENT.place}.
          Everything in it is made up.
        </p>
        <button type="button" className="btn btn-primary site-pill sign-in-button" onClick={() => navigate("/platform")}>
          Sign in as Ana
        </button>
      </div>
      <BackLink to="/">Back to the Site</BackLink>
    </main>
  );
}
