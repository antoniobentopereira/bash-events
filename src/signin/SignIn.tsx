import { Link, useNavigate } from "react-router-dom";
import { ORGANISER_LABEL } from "../data";

export default function SignIn() {
  const navigate = useNavigate();
  return (
    <main className="sign-in">
      <h1>Sign in to Bash</h1>
      <button type="button" onClick={() => navigate("/platform")}>
        Sign in as {ORGANISER_LABEL}
      </button>
      <p>
        <Link to="/">Back to the Site</Link>
      </p>
    </main>
  );
}
