import { projects } from "@/content/site";
import { Facts } from "./Facts";
import { Plot } from "./Plot";
import { Sheet } from "./Sheet";

export function Projects() {
  return (
    <Sheet id="projects" heading="hProjects">
      {projects.map(({ title, line, plot, alt, details, link }) => (
        <article className="work" key={title}>
          <Plot name={plot} label={alt} />
          <div>
            <h3>{title}</h3>
            <p className="line">{line}</p>
            <Facts rows={details} />
            {link && (
              <p className="links">
                <a href={link.href}>{link.label}</a>
              </p>
            )}
          </div>
        </article>
      ))}
    </Sheet>
  );
}
