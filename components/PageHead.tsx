import { Gust, GustLine } from "./Gust";

/**
 * The top of every inner page: yellow ground, the wind mark, and the title in the same place and size.
 * `lead` sits under the title. Children fill the right-hand column.
 */
export function PageHead({ title, hiddenPrefix, long, lead, children }: {
  title: string;
  hiddenPrefix?: string;
  /** For titles that are a sentence rather than a name. */
  long?: boolean;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Gust className="page-head">
      <div className="wind-mark" aria-hidden="true" />
      <div>
        <h1 className={long ? "page-title is-long" : "page-title"}>
          {hiddenPrefix && <span className="sr-only">{hiddenPrefix}</span>}
          <GustLine text={title} />
        </h1>
        {lead && <div className="page-lead">{lead}</div>}
      </div>
      {children}
    </Gust>
  );
}
