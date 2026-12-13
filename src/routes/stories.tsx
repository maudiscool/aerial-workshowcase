import { createFileRoute, Link } from "@tanstack/react-router";
import { StoryExperience } from "@/components/StoryExperience";
import coast from "../assets/turquoise-coast.jpg.asset.json";

export const Route = createFileRoute("/stories")({
  head: () => ({
    meta: [
      { title: "Stories from Above — Maud Preseun" },
      { name: "description", content: "Play an immersive visual story through Maud Preseun's aerial photography, chapter by chapter." },
      { property: "og:title", content: "Stories from Above — Maud Preseun" },
      { property: "og:description", content: "An interactive flight log of cinematic aerial photographs from five remarkable places." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: coast.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: coast.url },
    ],
  }),
  component: Stories,
});

function Stories() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-6 md:px-10">
        <Link to="/" className="font-display text-lg tracking-[0.3em] uppercase text-foreground">Maud Preseun</Link>
        <nav aria-label="Main navigation" className="flex items-center gap-5 text-[10px] font-medium tracking-[0.22em] uppercase sm:gap-8">
          <a href="/#work" className="transition hover:text-primary">Work</a>
          <a href="/#contact" className="hidden transition hover:text-primary sm:inline">Contact</a>
          <Link to="/" className="rounded-full border border-border px-4 py-2 transition hover:border-primary hover:text-primary">Portfolio</Link>
        </nav>
      </header>
      <StoryExperience />
    </div>
  );
}
