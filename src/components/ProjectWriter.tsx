import { useRef, useState } from "react";

export function ProjectWriter() {
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(f: File | undefined) {
    if (!f) return;
    if (f.size > 200_000) return setError("That file is too large. Please use a text file under 200 KB.");
    setError("");
    setFileName(f.name);
    const text = await f.text();
    setNotes((n) => (n ? n + "\n\n" : "") + text);
  }

  async function generate() {
    setBusy(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/describe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      if (!res.ok || !res.body) { setError(await res.text()); return; }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        setResult((r) => r + dec.decode(value, { stream: true }));
      }
    } catch {
      setError("Connection lost. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const [title, place, ...rest] = result.split("\n");

  return (
    <section id="studio" className="grid gap-12 border-t border-border px-6 py-28 md:grid-cols-2 md:px-12">
      <div>
        <p className="mb-4 text-xs tracking-[0.4em] uppercase text-primary">Project studio</p>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">Tell me about your shoot. Get it written like a film.</h2>
        <p className="mt-4 max-w-lg text-sm text-muted-foreground">Describe a drone project, or upload your notes as a text file, and AI will turn them into a cinematic portfolio description.</p>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={8}
          placeholder="e.g. Sunrise over the Faroe cliffs, DJI Inspire 3, 6K RAW, fog clearing over the sea stacks…"
          className="mt-8 w-full resize-y border border-border bg-transparent p-4 text-sm outline-hidden placeholder:text-muted-foreground/60 focus:border-primary"
        />
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            onClick={generate}
            disabled={busy || notes.trim().length < 10}
            className="border border-primary bg-primary px-7 py-3 text-xs tracking-[0.25em] uppercase text-primary-foreground transition hover:bg-transparent hover:text-primary disabled:opacity-40"
          >
            {busy ? "Writing…" : "Write description"}
          </button>
          <button onClick={() => fileRef.current?.click()} className="text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground">
            {fileName ? `Added: ${fileName}` : "Upload notes (.txt, .md)"}
          </button>
          <input ref={fileRef} type="file" accept=".txt,.md,.csv,text/plain,text/markdown" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </div>
        {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
      </div>
      <article className="min-h-[320px] border border-border p-8">
        {result ? (
          <>
            <h3 className="font-display text-3xl md:text-4xl">{title}</h3>
            {place && <p className="mt-2 text-xs tracking-[0.2em] uppercase text-primary">{place}</p>}
            <div className="mt-6 whitespace-pre-line leading-relaxed text-muted-foreground">{rest.join("\n").trim()}</div>
            {!busy && (
              <button onClick={() => navigator.clipboard.writeText(result)} className="mt-8 text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-primary">Copy text</button>
            )}
          </>
        ) : (
          <p className="font-display text-2xl text-muted-foreground/50">{busy ? "Framing the shot…" : "Your project description will appear here."}</p>
        )}
      </article>
    </section>
  );
}
