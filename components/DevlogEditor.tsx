"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { languageNames } from "@/i18n/routing";
import { authors, projectKeys, projects, translationLocales, type Post, type PostFields, type Project } from "@/lib/devlogTypes";
import { Markdown } from "./Markdown";

const noTranslation = { title: "", body: "" };

/** Writes a post and, on the other tabs, its translations. `startIn` is the tab to open first. */
export function DevlogEditor({ slug, initial, startIn = "ko" }: { slug?: string; initial: PostFields; startIn?: Post["lang"] }) {
  const t = useTranslations("devlog");
  const router = useRouter();
  const [post, setPost] = useState(initial);
  const [lang, setLang] = useState(startIn);
  const [saved, setSaved] = useState(true);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  const names = authors.some((name) => name === post.author) || !post.author ? authors : [...authors, post.author];

  const set = (change: Partial<PostFields>) => {
    setPost((old) => ({ ...old, ...change }));
    setSaved(false);
  };

  const text = lang === "ko" ? post : post[lang] ?? noTranslation;
  const setText = (change: Partial<typeof noTranslation>) => set(lang === "ko" ? change : { [lang]: { title: text.title, body: text.body, ...change } });
  const filled = (value?: string) => !!value?.trim();
  const halfDone = translationLocales.find((key) => filled(post[key]?.title) !== filled(post[key]?.body));

  useEffect(() => {
    if (saved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [saved]);

  /** Types into the text box the way a person would, so Ctrl + Z still works. */
  const insert = (value: string) => {
    const area = box.current;
    if (!area) return;
    area.focus();
    if (!document.execCommand("insertText", false, value)) {
      area.setRangeText(value, area.selectionStart, area.selectionEnd, "end");
      setText({ body: area.value });
    }
  };
  const wrap = (mark: string) => {
    const area = box.current!;
    const { selectionStart: start, selectionEnd: end } = area;
    insert(mark + area.value.slice(start, end) + mark);
    area.setSelectionRange(start + mark.length, end + mark.length);
  };
  const startLine = (mark: string) => {
    const area = box.current!;
    const { selectionStart: start, selectionEnd: end, value } = area;
    const line = value.lastIndexOf("\n", start - 1) + 1;
    area.setSelectionRange(line, end);
    insert(value.slice(line, end).split("\n").map((part) => mark + part).join("\n"));
  };

  const addCode = () => {
    const area = box.current!;
    const chosen = area.value.slice(area.selectionStart, area.selectionEnd);
    const before = area.selectionStart === 0 || area.value[area.selectionStart - 1] === "\n" ? "" : "\n";
    insert(`${before}\`\`\`csharp\n${chosen}\n\`\`\`\n`);
    if (!chosen) area.setSelectionRange(area.selectionStart - 5, area.selectionStart - 5);
  };

  const addImages = async (files: File[]) => {
    setBusy(true);
    setError("");
    try {
      for (const file of files) {
        const response = await fetch("/api/devlog/image", { method: "POST", headers: { "Content-Type": file.type }, body: file });
        if (!response.ok) throw new Error();
        const { url } = await response.json();
        insert(`\n![](${url})\n`);
      }
    } catch {
      setError(t("editor.imageError"));
    }
    setBusy(false);
  };

  const send = async (method: "POST" | "DELETE") => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/devlog", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...post, slug }) });
      if (!response.ok) throw new Error();
      const result = await response.json();
      setSaved(true);
      router.push(method === "DELETE" ? "/devlog" : `/devlog/${result.slug}`);
    } catch {
      setError(t(method === "DELETE" ? "editor.deleteError" : "editor.saveError"));
      setBusy(false);
    }
  };

  const picked = (list: FileList) => [...list].filter((file) => file.type.startsWith("image/"));

  return (
    <form className="editor" onSubmit={(event) => { event.preventDefault(); send("POST"); }}>
      <h1 className="sr-only">{t(slug ? "edit" : "write")}</h1>
      <div className="editor-langs" role="group" aria-label={t("editor.language")}>
        {(["ko", ...translationLocales] as const).map((key) => (
          <button key={key} type="button" aria-pressed={key === lang} disabled={busy} onClick={() => setLang(key)}>{languageNames[key]}</button>
        ))}
        {lang !== "ko" && <p>{t("editor.translationHelp")}</p>}
      </div>
      <input className="editor-title" aria-label={t("editor.title")} placeholder={t("editor.title")} lang={lang} value={text.title} onChange={(e) => setText({ title: e.target.value })} autoFocus={!slug} />
      <div className="editor-fields">
        <label>{t("editor.project")}
          <select value={post.project} onChange={(e) => set({ project: e.target.value as Project })}>
            {projectKeys.map((key) => <option key={key} value={key}>{projects[key] ?? t("etc")}</option>)}
          </select>
        </label>
        <label>{t("editor.author")}
          <select value={post.author} onChange={(e) => set({ author: e.target.value })}>
            {!post.author && <option value="" />}
            {names.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>{t("editor.date")}
          <input type="date" value={post.date} onChange={(e) => set({ date: e.target.value })} required />
        </label>
      </div>

      <div className="editor-page">
        <div className="editor-tools">
          <button type="button" disabled={preview} onClick={() => startLine("## ")}>{t("editor.heading")}</button>
          <button type="button" disabled={preview} onClick={() => wrap("**")}>{t("editor.bold")}</button>
          <button type="button" disabled={preview} onClick={() => startLine("- ")}>{t("editor.list")}</button>
          <button type="button" disabled={preview} onClick={addCode}>{t("editor.code")}</button>
          <label className={preview || busy ? "is-disabled" : undefined}>{t("editor.image")}
            <input type="file" className="sr-only" accept="image/png,image/jpeg,image/webp,image/gif" multiple disabled={preview || busy} onChange={(e) => { addImages(picked(e.target.files!)); e.target.value = ""; }} />
          </label>
          <button type="button" className="editor-preview" aria-pressed={preview} onClick={() => setPreview(!preview)}>{t(preview ? "editor.continue" : "editor.preview")}</button>
        </div>
        {preview && <div className="post-body"><Markdown source={text.body} /></div>}
        <textarea
          key={lang}
          ref={box}
          lang={lang}
          hidden={preview}
          aria-label={t("editor.body")}
          placeholder={t("editor.placeholder")}
          value={text.body}
          onChange={(e) => setText({ body: e.target.value })}
          onPaste={(e) => { const files = picked(e.clipboardData.files); if (files.length) { e.preventDefault(); addImages(files); } }}
          onDrop={(e) => { const files = picked(e.dataTransfer.files); if (files.length) { e.preventDefault(); addImages(files); } }}
        />
      </div>

      {halfDone && <p>{t("editor.translationHalf", { language: languageNames[halfDone] })}</p>}
      {error && <p role="alert" className="editor-error">{error}</p>}
      <div className="editor-actions">
        <button className="button" disabled={busy || !filled(post.title) || !filled(post.body) || !!halfDone}>{t("editor.save")}</button>
        <Link href={slug ? `/devlog/${slug}` : "/devlog"}>{t("editor.cancel")}</Link>
        {slug && (deleting
          ? <span>{t("editor.deleteAsk")} <button type="button" disabled={busy} onClick={() => send("DELETE")}>{t("editor.deleteYes")}</button> <button type="button" onClick={() => setDeleting(false)}>{t("editor.deleteNo")}</button></span>
          : <button type="button" onClick={() => setDeleting(true)}>{t("editor.delete")}</button>)}
      </div>
    </form>
  );
}
