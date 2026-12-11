import { createFileRoute } from "@tanstack/react-router";
import hero from "../assets/hero.jpg.asset.json";
import coast from "../assets/coast.jpg.asset.json";
import city from "../assets/city.jpg.asset.json";
import forest from "../assets/forest.jpg.asset.json";
import desert from "../assets/desert.jpg.asset.json";
import { ProjectWriter } from "../components/ProjectWriter";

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
  { img: coast.url, title: "Black Tide", place: "Reynisfjara, Iceland", year: "2026" },
  { img: city.url, title: "Night Grid", place: "Tokyo, Japan", year: "2025" },
  { img: forest.url, title: "Pine Line", place: "Black Forest, Germany", year: "2025" },
  { img: desert.url, title: "Dune Hours", place: "Erg Chebbi, Morocco", year: "2024" },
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
          <a href="#studio" className="hover:text-foreground">Studio</a>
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
          <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground">2024 — 2026</span>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {work.map((w, i) => (
            <figure key={w.title} className={`group relative overflow-hidden ${i % 2 ? "md:mt-24" : ""}`}>
              <img src={w.img} alt={`${w.title}, ${w.place}`} loading="lazy" className="aspect-[4/5] w-full object-cover grayscale-[30%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-(image:--gradient-veil) p-6">
                <div>
                  <h3 className="font-display text-2xl">{w.title}</h3>
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{w.place}</p>
                </div>
                <span className="text-xs text-primary">{w.year}</span>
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

      <ProjectWriter />

      <section id="contact" className="border-t border-border px-6 py-32 text-center md:px-12">
        <p className="mb-6 text-xs tracking-[0.4em] uppercase text-primary">Let's fly</p>
        <a href="mailto:hello@maudpreseun.com" className="font-display text-4xl transition hover:text-primary md:text-7xl">hello@maudpreseun.com</a>
        <p className="mt-16 text-xs tracking-[0.25em] uppercase text-muted-foreground">© 2026 Maud Preseun · Aerial Cinematography</p>
      </section>
    </div>
  );
}
