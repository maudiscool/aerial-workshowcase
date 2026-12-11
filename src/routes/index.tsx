import { createFileRoute } from "@tanstack/react-router";
import hero from "../assets/hero.jpg.asset.json";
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

const work = [
  { img: coast.url, title: "Turquoise Bay", detail: "Australia", alt: "Turquoise waves sweeping onto a white-sand beach at Turquoise Bay, Australia" },
  { img: terraces.url, title: "Green Terraces", detail: "Vietnam", alt: "Overhead view of green terraced fields beside pale green water in Vietnam" },
  { img: mountains.url, title: "Mountain Passage", detail: "Kyrgyzstan", alt: "A winding road crossing green ridges beneath layered multicoloured mountains in Kyrgyzstan" },
  { img: forest.url, title: "Into the Mist", detail: "Azores, Portugal", alt: "A straight corridor through dense evergreen forest disappearing into mist in the Azores, Portugal" },
];

const services = [
  { n: "01", t: "Commercial film", d: "Aerial sequences for brands, ads and campaigns." },
  { n: "02", t: "Real estate & architecture", d: "Properties and structures shown from above." },
  { n: "03", t: "Events & travel", d: "Landscapes, festivals and destinations, told cinematically." },
];

function Index() {
  return (
    <div className="bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="font-display text-lg tracking-[0.3em] uppercase">Maud Preseun</span>
        <nav className="hidden gap-8 text-xs tracking-[0.25em] uppercase text-muted-foreground sm:flex">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#about" className="hover:text-foreground">About</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
      </header>

      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <img src={hero.url} alt="Fog rolling through a mountain valley at blue hour" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-(image:--gradient-veil)" />
        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-12">
          <p className="mb-4 text-xs tracking-[0.4em] uppercase text-primary">Aerial cinematography</p>
          <h1 className="font-display max-w-4xl text-5xl leading-[0.95] md:text-8xl">The world,<br />from above.</h1>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#work" className="border border-primary bg-primary px-7 py-3 text-xs tracking-[0.25em] uppercase text-primary-foreground transition hover:bg-transparent hover:text-primary">View work</a>
            <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">FAA Part 107 · 4K / 6K RAW</span>
          </div>
        </div>
      </section>

      <section id="work" className="px-6 py-28 md:px-12">
        <div className="mb-14 flex items-end justify-between border-b border-border pb-6">
          <h2 className="font-display text-4xl md:text-6xl">Selected work</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {work.map((w, i) => (
            <figure key={w.title} className={`group relative overflow-hidden ${i % 2 ? "md:mt-24" : ""}`}>
              <img src={w.img} alt={w.alt} loading="lazy" className="aspect-video w-full object-cover" />
              <figcaption className="border-b border-border py-5">
                <div>
                  <h3 className="font-display text-2xl">{w.title}</h3>
                  <p className="mt-1 text-xs tracking-[0.2em] uppercase text-muted-foreground">{w.detail}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="about" className="grid gap-16 border-t border-border px-6 py-28 md:grid-cols-2 md:px-12">
        <div>
          <p className="mb-4 text-xs tracking-[0.4em] uppercase text-primary">About</p>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">Patient light, steady hands, and a love for the view nobody else gets.</h2>
          <p className="mt-6 max-w-lg text-muted-foreground">I'm Maud, a licensed drone pilot and cinematographer. For over eight years I've chased fog, tides and city lights to capture places from angles that make people stop scrolling.</p>
        </div>
        <ul className="divide-y divide-border">
          {services.map((s) => (
            <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-4 py-7">
              <span className="text-sm text-primary">{s.n}</span>
              <div>
                <h3 className="font-display text-2xl">{s.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="border-t border-border px-6 py-32 text-center md:px-12">
        <p className="mb-6 text-xs tracking-[0.4em] uppercase text-primary">Let's fly</p>
        <a href="mailto:hello@maudpreseun.com" className="font-display text-4xl transition hover:text-primary md:text-7xl">hello@maudpreseun.com</a>
        <p className="mt-16 text-xs tracking-[0.25em] uppercase text-muted-foreground">© 2026 Maud Preseun · Aerial Cinematography</p>
      </section>
    </div>
  );
}
