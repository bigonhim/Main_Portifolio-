import { shelfIntro, shelves } from "@/content/site";
import { Play } from "./Play";
import { Plot } from "./Plot";
import { Sheet } from "./Sheet";

export function Shelf() {
  return (
    <Sheet id="shelf" heading="hShelf">
      <p className="line">{shelfIntro}</p>
      {shelves.map(({ title, items }) => (
        <section className="shelf" key={title}>
          <h3>{title}</h3>
          <ol style={{ "--across": items.length } as React.CSSProperties}>
            {items.map(({ title, by, plot, alt, music }) => (
              <li key={title}>
                <Plot name={plot} label={alt} />
                <h4>{title}</h4>
                <p>{by}</p>
                {music && <Play music={music} plot={plot} title={title} />}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </Sheet>
  );
}
