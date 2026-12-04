import { Link } from "react-router-dom";

export default function StudioComingSoon() {
  return (
    <>
      <h1>3D Studio</h1>
      <p>Coming soon: walk through your event in 3D, with the venue and features you chose.</p>
      <p>
        <Link to="/platform/event">← Back to the Event overview</Link>
      </p>
    </>
  );
}
