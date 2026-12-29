import { Fragment, type ReactNode } from "react";
import { isClip } from "@/lib/devlogText";
import { Clip } from "./Clip";

/**
 * The part of Markdown the devlog uses: headings, bold, italics, links, images, .mp4 loops,
 * lists, quotes, code, dividers, and a YouTube address on its own line.
 * It builds React elements, so HTML typed into a post shows up as plain text.
 */
export function Markdown({ source }: { source: string }) {
  return <>{blocks(source.replace(/\r\n/g, "\n").split("\n"), true)}</>;
}

/** Section headings in order, with the ids Markdown gives them. */
export function headings(source: string) {
  let code = false;
  return source.split(/\r?\n/).flatMap((line) => {
    if (line.startsWith("```")) code = !code;
    const match = code ? null : line.match(heading);
    return match ? [{ level: match[1].length < 3 ? 2 : 3, text: match[2].replace(/[*`]/g, "") }] : [];
  }).map((item, n) => ({ ...item, id: `s${n + 1}` }));
}

const heading = /^(#{1,3})\s+(.*)$/;

const listItem = /^\s*(?:[-*]|(\d+)[.)])\s+(.*)$/;
const image = /!\[([^\]]*)\]\(([^)\s]+)\)/;
const youtube = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|live\/)|youtu\.be\/)([\w-]{11})\S*$/;
const startsBlock = (line: string) => /^(#{1,3}\s|>|```|(-{3,}|\*{3,})\s*$)/.test(line) || listItem.test(line) || youtube.test(line.trim());

function blocks(lines: string[], top = false) {
  const out: ReactNode[] = [];
  let section = 0;
  let i = 0;
  const take = (test: (line: string) => boolean) => {
    const start = i;
    while (i < lines.length && test(lines[i])) i++;
    return lines.slice(start, i);
  };

  while (i < lines.length) {
    const line = lines[i];
    const key = i;
    const title = line.match(heading);
    const video = line.trim().match(youtube);
    const item = line.match(listItem);

    if (!line.trim()) {
      i++;
    } else if (title) {
      i++;
      const id = top ? `s${++section}` : undefined;
      // The post title is the h1, so # and ## are both h2.
      out.push(title[1].length < 3 ? <h2 key={key} id={id}>{inline(title[2])}</h2> : <h3 key={key} id={id}>{inline(title[2])}</h3>);
    } else if (line.startsWith("```")) {
      i++;
      const code = take((next) => !next.startsWith("```"));
      i++;
      out.push(<Code key={key} language={line.slice(3).trim()} code={code.join("\n")} />);
    } else if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      i++;
      out.push(<hr key={key} />);
    } else if (line.startsWith(">")) {
      out.push(<blockquote key={key}>{blocks(take((next) => next.startsWith(">")).map((next) => next.replace(/^>\s?/, "")))}</blockquote>);
    } else if (item) {
      const ordered = item[1] !== undefined;
      const items = take((next) => {
        const match = next.match(listItem);
        return !!match && (match[1] !== undefined) === ordered;
      }).map((next, n) => <li key={n}>{sentences([next.match(listItem)![2]])}</li>);
      out.push(ordered ? <ol key={key} start={Number(item[1])}>{items}</ol> : <ul key={key}>{items}</ul>);
    } else if (video) {
      i++;
      out.push(<iframe key={key} className="video" src={`https://www.youtube-nocookie.com/embed/${video[1]}`} title="YouTube" loading="lazy" allowFullScreen />);
    } else {
      i++;
      const text = [line, ...take((next) => !!next.trim() && !startsBlock(next))];
      out.push(<p key={key}>{sentences(text)}</p>);
    }
  }
  return out;
}

/** Starts a new line after every Korean sentence that ends in "다.", as well as where the writer pressed Enter. */
function sentences(lines: string[]) {
  return lines.flatMap(splitSentences).map((part, n) => <Fragment key={n}>{n > 0 && <br />}{inline(part)}</Fragment>);
}

function splitSentences(line: string) {
  const out = [""];
  for (const piece of line.split(/(?<=다\.[*"'”’)]*)\s+/)) {
    const last = out[out.length - 1];
    // Bold, italics or code that runs over several sentences has to stay in one piece.
    const open = (last.match(/\*\*/g)?.length ?? 0) % 2 || (last.replaceAll("**", "").match(/[*`]/g)?.length ?? 0) % 2;
    if (!last || open) out[out.length - 1] = last ? `${last} ${piece}` : piece;
    else out.push(piece);
  }
  return out;
}

const token = new RegExp(`(\`[^\`]+\`|${image.source}|\\[[^\\]]+\\]\\([^)\\s]+\\)|\\*\\*.+?\\*\\*|\\*[^*\\s][^*]*\\*|https?://[^\\s<>)]+)`);
const safe = (url: string) => (/^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url) ? url : undefined);

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = text;
  for (let match = rest.match(token); match; match = rest.match(token)) {
    const part = match[0];
    const key = out.length;
    if (match.index) out.push(<Fragment key={`t${key}`}>{rest.slice(0, match.index)}</Fragment>);
    out.push(<Fragment key={key}>{element(part)}</Fragment>);
    rest = rest.slice(match.index! + part.length);
  }
  if (rest) out.push(<Fragment key="end">{rest}</Fragment>);
  return out;
}

function element(part: string): ReactNode {
  if (part.startsWith("`")) return <code>{part.slice(1, -1)}</code>;
  if (part.startsWith("**")) return <strong>{inline(part.slice(2, -2))}</strong>;
  if (part.startsWith("*")) return <em>{inline(part.slice(1, -1))}</em>;
  const picture = part.match(image);
  if (picture && isClip(picture[2]) && safe(picture[2])) return <Clip src={picture[2]} alt={picture[1]} />;
  // eslint-disable-next-line @next/next/no-img-element -- posts don't record image sizes
  if (picture) return <img src={safe(picture[2])} alt={picture[1]} loading="lazy" />;
  const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
  const href = safe(link ? link[2] : part);
  const external = href?.startsWith("http");
  return <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>{link ? inline(link[1]) : part}</a>;
}

const words = "abstract as async await base bool break case catch char class const continue default def do double elif else enum export extends false finally float for foreach from function get if implements import in int interface internal is let long namespace new None null object out override params private protected public readonly ref return sealed self set static string struct super switch this throw true True False try type typeof uint using var virtual void while yield";
const keywords = new Set(words.split(" "));
const hashComments = /^(py|python|sh|bash|shell|yaml|yml|toml|ruby|rb|gdscript)$/i;

/** Colors comments, strings, numbers and common keywords. Close enough for C#, JS and Python snippets. */
function Code({ language, code }: { language: string; code: string }) {
  const comment = hashComments.test(language) ? "#.*" : "\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/";
  const parts = code.split(new RegExp(`(${comment}|"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'|\\b\\d[\\w.]*|\\b[A-Za-z_]\\w*)`));
  const kind = (part: string) => {
    if (/^(\/\/|\/\*|#)/.test(part)) return "code-comment";
    if (/^["']/.test(part)) return "code-string";
    if (/^\d/.test(part)) return "code-number";
    if (keywords.has(part)) return "code-keyword";
  };
  return (
    <figure className="code">
      {language && <figcaption>{language}</figcaption>}
      <pre><code>
        {parts.map((part, n) => {
          const name = n % 2 ? kind(part) : undefined;
          return name ? <span key={n} className={name}>{part}</span> : part;
        })}
      </code></pre>
    </figure>
  );
}
