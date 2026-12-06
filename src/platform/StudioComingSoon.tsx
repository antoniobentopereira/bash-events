import { Box } from "lucide-react";
import { ACTIVE_EVENT } from "../data";
import { AiPicture } from "../visuals/SupplierPicture";
import ModuleComingSoon from "./ModuleComingSoon";

/** The 3D Studio is not built yet: until it is, the Studio shows what it will start from (audit N4). */
export default function StudioComingSoon() {
  return (
    <>
      <ModuleComingSoon
        title="3D Studio"
        label="Coming soon"
        text="Walk through your event in 3D, with the venue and features you chose."
        Icon={Box}
      />
      <section className="studio-inputs" aria-labelledby="studio-inputs-title">
        <h2 id="studio-inputs-title" className="section-heading">
          What the Studio starts from
        </h2>
        <p className="page-intro">
          Sofia's moodboard for {ACTIVE_EVENT.name}, and the three decoration concepts the decorator drew from it.
        </p>
        <div className="studio-moodboard">
          <AiPicture id="sofia-moodboard" />
        </div>
        <ul className="studio-concepts">
          {(["decoration-concept-1", "decoration-concept-2", "decoration-concept-3"] as const).map((id) => (
            <li key={id}>
              <AiPicture id={id} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
