import { sheets } from "@/content/site";
import type { PlotName } from "@/lib/plotter/plotter";
import { Plot } from "./Plot";

interface Props {
  id: string;
  heading?: PlotName;
  children: React.ReactNode;
}

/** One sheet of the drawing set, with its title block along the bottom edge. */
export function Sheet({ id, heading, children }: Props) {
  const number = sheets.findIndex((s) => s.id === id) + 1;
  const name = sheets[number - 1].title;
  return (
    <section className={id === "cover" ? "sheet cover" : "sheet"} id={id}>
      {heading && (
        <h2>
          <span className="txt">{name}</span>
          <Plot name={heading} />
        </h2>
      )}
      {children}
      <div className="block">
        <p>
          <span>Drawn by</span> <strong>bigoninc</strong>
        </p>
        <p className="t">
          <span>Title</span> <strong>{name}</strong>
        </p>
        <p>
          <span>Sheet</span>{" "}
          <strong>
            {number} of {sheets.length}
          </strong>
        </p>
      </div>
    </section>
  );
}
