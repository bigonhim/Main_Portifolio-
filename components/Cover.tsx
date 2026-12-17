import { person } from "@/content/site";
import { Facts } from "./Facts";
import { Plot } from "./Plot";
import { Sheet } from "./Sheet";

export function Cover() {
  return (
    <Sheet id="cover">
      <div className="opening">
        <figure className="me">
          <Plot name="me" label={`Portrait of ${person.name} in a suit and tie, engraved in pen lines`} />
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element -- only shown without JavaScript */}
            <img src="/portrait.webp" alt={`Portrait of ${person.name} in a suit and tie`} width={974} height={1090} />
          </noscript>
        </figure>
        <div className="intro">
          <h1>
            <span className="txt">{person.name}</span>
            <Plot name="name" />
          </h1>
          <p className="handle-line">
            <span className="txt">bigoninc</span>
            <Plot name="handle" />
          </p>
          <p className="lead">{person.intro}</p>
          <p className="buttons">
            <a className="btn solid" href="#projects">
              See my projects
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </p>
          <Facts className="facts" rows={person.facts} />
        </div>
      </div>
    </Sheet>
  );
}
