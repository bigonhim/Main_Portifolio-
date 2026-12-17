import { jobs, story, studying } from "@/content/site";
import { Facts } from "./Facts";
import { Plot } from "./Plot";
import { Sheet } from "./Sheet";

export function About() {
  return (
    <Sheet id="about" heading="hAbout">
      <div className="two">
        <figure>
          <Plot name="logo" label="The AB logo drawn as a technical drawing, with its guides and measurements" />
          <figcaption>My initials, leaning on each other at exactly 19.6 degrees.</figcaption>
        </figure>
        <div>
          <h3>{story.title}</h3>
          {story.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <Facts className="table" rows={studying} />
        </div>
      </div>

      <div className="jobs">
        <h3>Where I have worked</h3>
        <ol>
          {jobs.map(({ when, company, role, plot, text }) => (
            <li key={company}>
              <Plot name={plot} />
              <div>
                <p className="when">{when}</p>
                <h4>{company}</h4>
                <p className="role">{role}</p>
                {text && <p>{text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Sheet>
  );
}
