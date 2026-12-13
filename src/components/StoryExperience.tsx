import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nextPhotoIndex, storyFrames, work } from "@/lib/portfolio-work";

const STORY_DURATION = 6500;
const chapters = work.map((project) => ({
  area: project.area,
  count: project.photos.length,
  start: storyFrames.findIndex((frame) => frame.area === project.area),
}));

export function StoryExperience() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsed = useRef(0);

  const resetProgress = () => {
    elapsed.current = 0;
    setProgress(0);
  };

  const go = (direction: number) => {
    resetProgress();
    setIndex((current) => nextPhotoIndex(current, direction, storyFrames.length));
  };

  const selectFrame = (nextIndex: number) => {
    resetProgress();
    setIndex(nextIndex);
  };

  useEffect(() => {
    if (!playing) return;
    let animationFrame = 0;
    let previousTime = performance.now();

    const tick = (now: number) => {
      elapsed.current += now - previousTime;
      previousTime = now;
      if (elapsed.current >= STORY_DURATION) {
        elapsed.current = 0;
        setProgress(0);
        setIndex((current) => nextPhotoIndex(current, 1, storyFrames.length));
        return;
      }
      setProgress((elapsed.current / STORY_DURATION) * 100);
      animationFrame = requestAnimationFrame(tick);
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [playing, index]);

  const frame = storyFrames[index];
  if (!frame) return null;

  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-8 pt-28 md:px-10 md:pt-32">
      <img
        key={`background-${frame.src}`}
        src={frame.src}
        alt=""
        aria-hidden="true"
        className="story-background absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-background/40 via-background/70 to-background" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-2xl sm:aspect-video">
            <img
              key={frame.src}
              src={frame.src}
              alt={frame.alt}
              className="story-frame-in absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-background/30" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[10px] font-medium tracking-[0.25em] uppercase md:p-7">
              <span>{String(index + 1).padStart(2, "0")} / {String(storyFrames.length).padStart(2, "0")}</span>
              <span>{frame.area} · {frame.year}</span>
            </div>
            <div aria-live="polite" className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <p className="mb-2 text-[10px] tracking-[0.3em] uppercase text-primary">{frame.location}</p>
              <h2 className="font-display text-4xl leading-none md:text-6xl">{frame.title}</h2>
            </div>
          </div>

          <aside className="flex flex-col">
            <p className="text-[10px] tracking-[0.4em] uppercase text-primary">The flight log</p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] lg:text-6xl">Stories<br />from above.</h1>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Press play and drift through five places, one frame at a time. Or choose a chapter and explore at your own pace.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((current) => !current)}
                aria-label={playing ? "Pause visual story" : "Play visual story"}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[10px] font-medium tracking-[0.2em] uppercase text-primary-foreground transition hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4 fill-current" />}
                {playing ? "Pause" : "Play story"}
              </button>
              <div className="flex items-center rounded-full border border-border bg-card/70 p-1 backdrop-blur-md">
                <button type="button" aria-label="Previous story photo" onClick={() => go(-1)} className="grid size-9 place-items-center rounded-full transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  <ArrowLeft className="size-4" strokeWidth={1.5} />
                </button>
                <button type="button" aria-label="Next story photo" onClick={() => go(1)} className="grid size-9 place-items-center rounded-full transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <nav aria-label="Story chapters" className="mt-8 border-t border-border">
              {chapters.map((chapter, chapterIndex) => {
                const active = chapter.area === frame.area;
                return (
                  <button
                    key={chapter.area}
                    type="button"
                    onClick={() => selectFrame(chapter.start)}
                    aria-current={active ? "step" : undefined}
                    className={`group flex w-full items-center gap-4 border-b border-border py-3 text-left transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <span className={`text-[10px] tabular-nums ${active ? "text-primary" : "text-muted-foreground"}`}>{String(chapterIndex + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-xs tracking-[0.16em] uppercase">{chapter.area}</span>
                    <span className="text-[10px] tabular-nums text-muted-foreground">{chapter.count} frames</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>

        <div className="mt-7 flex gap-1.5" aria-label="Story progress">
          {storyFrames.map((item, itemIndex) => {
            const fill = itemIndex < index ? 1 : itemIndex === index ? progress / 100 : 0;
            return (
              <button
                key={item.src}
                type="button"
                aria-label={`Show story photo ${itemIndex + 1}: ${item.title}`}
                onClick={() => selectFrame(itemIndex)}
                className="group flex h-6 flex-1 items-center focus-visible:outline-none"
              >
                <span className="relative h-px w-full overflow-visible bg-foreground/20 transition-colors group-hover:bg-foreground/50 group-focus-visible:bg-primary">
                  <span className="absolute inset-0 origin-left bg-primary" style={{ transform: `scaleX(${fill})` }} />
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-[9px] tracking-[0.25em] uppercase text-muted-foreground">
          <span>{playing ? "Now playing" : "Take your time"}</span>
          <span>Use the chapters or arrows to explore</span>
        </div>
      </div>
    </main>
  );
}
