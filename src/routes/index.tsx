import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import terraces from "../assets/terraces.jpg.asset.json";
import forest from "../assets/misty-forest.jpg.asset.json";
import mountains from "../assets/mountain-road.jpg.asset.json";
import coast from "../assets/turquoise-coast.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maud Preseun — Aerial Cinematography" },
      { name: "description", content: "Cinematic drone photography and film by Maud Preseun." },
      { property: "og:title", content: "Maud Preseun — Aerial Cinematography" },
      { property: "og:description", content: "Cinematic drone photography and film by Maud Preseun." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Years are provisional until Maud confirms them; add more images per area to enable the arrows.
const work = [
  { imgs: [coast.url], title: "Lucky Bay", year: "2026", detail: "Lucky Bay, WA, Australia", alt: "Turquoise waves sweeping onto a white-sand beach at Lucky Bay, WA, Australia" },
  { imgs: [terraces.url], title: "Green Terraces", year: "2026", detail: "Vietnam", alt: "Overhead view of green terraced fields beside pale green water in Vietnam" },
  { imgs: [mountains.url], title: "Mountain Passage", year: "2026", detail: "Kyrgyzstan", alt: "A winding road crossing green ridges beneath layered multicoloured mountains in Kyrgyzstan" },
  { imgs: [forest.url], title: "Into the Mist", year: "2023", detail: "Azores, Portugal", alt: "A straight corridor through dense evergreen forest disappearing into mist in the Azores, Portugal" },
];

function Gallery({ imgs, alt }: { imgs: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((c) => (c + d + imgs.length) % imgs.length);
  const btn = "absolute top-1/2 -translate-y-1/2 grid size-11 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur-sm transition hover:bg-primary hover:text-primary-foreground disabled:opacity-30";
  return (
    <div className="relative">
      <img src={imgs[i]} alt={alt} loading="lazy" className="aspect-video w-full object-cover" />
      <button type="button" aria-label="Previous photo" onClick={() => go(-1)} disabled={imgs.length < 2} className={`${btn} left-3`}><ChevronLeft className="size-5" /></button>
      <button type="button" aria-label="Next photo" onClick={() => go(1)} disabled={imgs.length < 2} className={`${btn} right-3`}><ChevronRight className="size-5" /></button>
      {imgs.length > 1 && <span className="absolute bottom-3 right-3 rounded-full bg-background/70 px-3 py-1 text-xs">{i + 1} / {imgs.length}</span>}
    </div>
  );
}

const facts = [
  { k: "8+", v: "years flying" },
  { k: "4", v: "countries" },
  { k: "6K", v: "RAW footage" },
];

function Index() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="bg-background text-foreground">
      <header className={`fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 transition-colors md:px-12 ${scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "bg-linear-to-b from-background/80 to-transparent"}`}>
        <span className="font-display text-lg tracking-[0.3em] uppercase text-foreground drop-shadow">Maud Preseun</span>
        <nav className="hidden gap-8 text-xs font-medium tracking-[0.25em] uppercase text-foreground drop-shadow sm:flex">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#work" className="hover:text-primary">Work</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
      </header>

      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <img src={coast.url} alt="Maud Preseun's aerial photograph of Lucky Bay, WA, Australia" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-(image:--gradient-veil)" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-12">
          <h1 className="font-display max-w-4xl text-5xl leading-[0.95] md:text-8xl">The world,<br />from above.</h1>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#work" className="rounded-full border border-primary bg-primary px-7 py-3 text-xs tracking-[0.25em] uppercase text-primary-foreground transition hover:bg-transparent hover:text-primary">View work</a>
            <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">FAA Part 107 · 4K / 6K RAW</span>
          </div>
        </div>
      </section>

      <section id="about" className="grid items-center gap-12 px-6 py-28 md:grid-cols-[2fr_3fr] md:gap-20 md:px-12">
        <div className="relative">
          <div className="grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-2xl bg-secondary text-xs tracking-[0.3em] uppercase text-muted-foreground">Portrait of Maud</div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-card px-6 py-4 md:block">
            <p className="font-display text-3xl text-primary">FAA Part 107</p>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Licensed pilot</p>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs tracking-[0.4em] uppercase text-primary">About</p>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">Patient light, steady hands, and a love for the view nobody else gets.</h2>
          <p className="mt-6 max-w-xl text-muted-foreground">I'm Maud, a licensed drone pilot and cinematographer. For over eight years I've chased fog, tides and city lights to capture places from angles that make people stop scrolling. I film commercial work, real estate and architecture, events and travel.</p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8">
            {facts.map((f) => (
              <div key={f.v}>
                <dt className="font-display text-5xl">{f.k}</dt>
                <dd className="mt-1 text-xs tracking-[0.2em] uppercase text-muted-foreground">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" className="border-t border-border px-6 py-28 md:px-12">
        <div className="mb-14 flex items-end justify-between border-b border-border pb-6">
          <h2 className="font-display text-4xl md:text-6xl">My recent work</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {work.map((w, i) => (
            <figure key={w.title} className={`group relative overflow-hidden ${i % 2 ? "md:mt-24" : ""}`}>
              <Gallery imgs={w.imgs} alt={w.alt} />
              <figcaption className="border-b border-border py-5">
                <div>
                  <h3 className="font-display text-2xl">{w.title} <span className="text-primary">· {w.year}</span></h3>
                  <p className="mt-1 text-xs tracking-[0.2em] uppercase text-muted-foreground">{w.detail}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-border px-6 py-32 text-center md:px-12">
        <p className="mb-6 text-xs tracking-[0.4em] uppercase text-primary">Let's fly</p>
        <a href="mailto:hello@maudpreseun.com" className="font-display text-4xl transition hover:text-primary md:text-7xl">hello@maudpreseun.com</a>
        <p className="mt-16 text-xs tracking-[0.25em] uppercase text-muted-foreground">© 2026 Maud Preseun · Aerial Cinematography</p>
      </section>
    </div>
  );
}
