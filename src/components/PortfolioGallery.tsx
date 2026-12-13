import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { nextPhotoIndex, type PortfolioProject } from "@/lib/portfolio-work";

export function PortfolioGallery({ project }: { project: PortfolioProject }) {
  const [position, setPosition] = useState({ index: 0, previous: 0, direction: 1, revision: 0 });
  const [open, setOpen] = useState(false);
  const photo = project.photos[position.index];
  const previous = project.photos[position.previous];
  if (!photo) return null;

  const go = (direction: number) => setPosition((current) => ({
    index: nextPhotoIndex(current.index, direction, project.photos.length),
    previous: current.index,
    direction,
    revision: current.revision + 1,
  }));
  const animation = position.revision ? (position.direction > 0 ? "photo-enter-next" : "photo-enter-previous") : "";
  const arrowClass = "group/arrow absolute top-1/2 z-10 grid size-14 -translate-y-1/2 place-items-center rounded-full text-foreground/85 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-20";
  const arrowIcon = "arrow-chevron size-10 transition-transform duration-200";
  const scrim = "pointer-events-none absolute inset-y-0 z-0 w-16 md:w-24";
  const arrows = (enlarged: boolean) => (<>
    <span aria-hidden="true" className={`${scrim} left-0 bg-linear-to-r from-background/50 to-transparent`} />
    <span aria-hidden="true" className={`${scrim} right-0 bg-linear-to-l from-background/50 to-transparent`} />
    <button type="button" aria-label={`Previous photo — ${project.area}${enlarged ? " enlarged" : ""}`} title="Previous photo" onClick={() => go(-1)} disabled={project.photos.length < 2} className={`${arrowClass} left-1 md:left-3`}>
      <ChevronLeft strokeWidth={1.1} className={`${arrowIcon} group-hover/arrow:-translate-x-1`} />
    </button>
    <button type="button" aria-label={`Next photo — ${project.area}${enlarged ? " enlarged" : ""}`} title="Next photo" onClick={() => go(1)} disabled={project.photos.length < 2} className={`${arrowClass} right-1 md:right-3`}>
      <ChevronRight strokeWidth={1.1} className={`${arrowIcon} group-hover/arrow:translate-x-1`} />
    </button>
    <span className="absolute bottom-3 right-3 z-10 rounded-full bg-background/80 px-3 py-1 text-xs text-foreground">{position.index + 1} / {project.photos.length}</span>
  </>);

  return (<Dialog open={open} onOpenChange={setOpen}>
    <div className="relative overflow-hidden bg-background">
      <DialogPrimitive.Trigger asChild>
        <Button variant="ghost" aria-label={`Enlarge photo — ${project.area}`} title="Enlarge photo" className="group/photo relative block aspect-video h-auto w-full overflow-hidden rounded-none p-0 hover:bg-transparent">
          {previous && position.revision > 0 && <img src={previous.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />}
          <img key={position.revision} src={photo.src} alt={photo.alt} loading="lazy" className={`relative h-full w-full object-cover ${animation}`} />
          <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-background/80 text-foreground transition group-hover/photo:bg-primary group-hover/photo:text-primary-foreground"><Maximize2 className="size-4" /></span>
        </Button>
      </DialogPrimitive.Trigger>
      {arrows(false)}
    </div>
    <figcaption aria-live="polite" className="border-b border-border py-5">
      <h3 className="font-display text-2xl">{photo.title} <span className="text-primary">· {photo.year}</span></h3>
      <p className="mt-1 text-xs tracking-[0.2em] uppercase text-muted-foreground">{photo.location}</p>
    </figcaption>
    <DialogPortal>
      <DialogOverlay className="bg-background/95 backdrop-blur-md motion-reduce:animate-none" />
      <DialogPrimitive.Content className="fixed inset-0 z-50 flex flex-col bg-background text-foreground outline-none motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-300" onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          go(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <div className="flex min-h-20 shrink-0 items-center justify-between gap-4 border-b border-border px-5 py-4 md:px-8">
          <div aria-live="polite" className="min-w-0">
            <DialogTitle className="font-display text-2xl md:text-3xl">{photo.title} <span className="text-primary">· {photo.year}</span></DialogTitle>
            <DialogDescription className="mt-1 text-xs text-muted-foreground">{photo.location}</DialogDescription>
          </div>
          <DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label="Close enlarged photo" title="Close" className="size-11 shrink-0 rounded-full"><X /></Button></DialogPrimitive.Close>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          {previous && position.revision > 0 && <img src={previous.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-contain" />}
          <img key={position.revision} src={photo.src} alt={photo.alt} className={`absolute inset-0 h-full w-full bg-background object-contain ${animation}`} />
          {arrows(true)}
        </div>
      </DialogPrimitive.Content>
    </DialogPortal>
  </Dialog>);
}