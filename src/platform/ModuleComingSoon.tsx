import { Link } from "react-router-dom";

/** A Platform module the Tour never visits: a short state instead of a dead end. */
export default function ModuleComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <>
      <p>
        <Link to="/platform/event">← Event overview</Link>
      </p>
      <h1>{title}</h1>
      <p>{text}</p>
    </>
  );
}
