import { Fragment } from "react";

/** Pairs of label and text. */
export function Facts({ rows, className }: { rows: string[][]; className?: string }) {
  return (
    <dl className={className}>
      {rows.map(([label, text]) => (
        <Fragment key={label}>
          <dt>{label}</dt>
          <dd>{text}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
