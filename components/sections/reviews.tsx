"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Supplied excerpts, quoted verbatim. No reviewer names: none were provided. */
const reviews = [
  "Really enjoy working out at this gym! It's always clean, well-maintained, and air-conditioned. The trainers are knowledgeable and helpful.",
  "Really happy with this gym! It's always clean, the staff are friendly and welcoming, and all the equipment is in great condition.",
  "Advance modern gym around 1-2kms. Staffs are very polite. Maintain very cleaness. No complaints.",
];

export function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [positions, setPositions] = useState(reviews.length);

  /** Distance between two cards, and how many positions the track can actually reach. */
  const measure = useCallback(() => {
    const el = track.current!;
    const cards = el.children as HTMLCollectionOf<HTMLElement>;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    return { el, step, positions: Math.round((el.scrollWidth - el.clientWidth) / step) + 1 };
  }, []);

  useEffect(() => {
    const sync = () => {
      const m = measure();
      setPositions(m.positions);
      setActive(Math.min(m.positions - 1, Math.round(m.el.scrollLeft / m.step)));
    };
    sync();
    const el = track.current!;
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [measure]);

  const go = (index: number) => {
    const { el, step } = measure();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((index + positions) % positions) * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="reviews" className="section border-t border-line">
      <div className="shell">
        <SectionHeading label="Member reviews" title={<>Real experiences. <span className="block">Real community.</span></>}>
          <div className="flex items-end gap-4">
            <p className="display text-6xl text-fg">{site.rating}<span className="text-2xl text-muted"> / 5</span></p>
            <div className="pb-1 text-left">
              <Stars />
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em]">{site.reviewCount} Google reviews</p>
            </div>
          </div>
        </SectionHeading>

        <Reveal>
          <div role="group" aria-roledescription="carousel" aria-label="Member reviews">
            <ul ref={track} className="scroller relative flex snap-x snap-mandatory gap-4 overflow-x-auto">
              {reviews.map((text, i) => (
                <li key={i} aria-label={`Review ${i + 1} of ${reviews.length}`} className="flex w-full shrink-0 snap-start md:w-[calc((100%-1rem)/2)]">
                  <figure className="flex w-full flex-col justify-between gap-6 rounded-sm border border-line bg-card p-6 sm:gap-8 sm:p-10">
                    <div>
                      <Stars />
                      <blockquote className="mt-5 text-lg leading-relaxed sm:mt-6 sm:text-2xl">“{text}”</blockquote>
                    </div>
                    <figcaption className="border-t border-line pt-5 text-sm text-muted">Google review excerpt</figcaption>
                  </figure>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-3">
                <Button variant="outline" className="w-12 px-0" onClick={() => go(active - 1)} aria-label="Previous review"><ArrowLeft /></Button>
                <Button variant="outline" className="w-12 px-0" onClick={() => go(active + 1)} aria-label="Next review"><ArrowRight /></Button>
                <div className="ml-2 flex">
                  {Array.from({ length: positions }, (_, i) => (
                    <button key={i} type="button" onClick={() => go(i)} aria-label={`Show review slide ${i + 1}`} aria-current={i === active} className="grid h-11 min-w-6 place-items-center px-1">
                      <span className={cn("block h-1.5 rounded-full transition-all", i === active ? "w-8 bg-accent" : "w-3 bg-white/25")} />
                    </button>
                  ))}
                </div>
              </div>
              <Button asChild className="w-full sm:w-auto">
                <ExternalLink href={site.reviews}>Google reviews <ArrowUpRight /></ExternalLink>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <div className="flex gap-1" role="img" aria-label="Star rating">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-accent text-accent" aria-hidden="true" />)}
    </div>
  );
}
