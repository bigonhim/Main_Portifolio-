import { alsoKnown, skills } from "@/content/site";
import { Facts } from "./Facts";
import { Plot } from "./Plot";
import { Sheet } from "./Sheet";

export function Skills() {
  return (
    <Sheet id="skills" heading="hSkills">
      <div className="skills">
        {skills.map(({ title, plot, skills }) => (
          <section key={title}>
            <div className="group">
              <Plot name={plot} />
              <h3>{title}</h3>
            </div>
            <Facts rows={skills} />
          </section>
        ))}
        <Facts className="table" rows={alsoKnown} />
      </div>
    </Sheet>
  );
}
