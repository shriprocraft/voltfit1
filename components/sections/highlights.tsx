import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const items = [
  { title: ["Trainer", "support"], text: "Helpful trainers to support your workout journey.", href: "#about" },
  { title: ["Modern", "equipment"], text: "Well-maintained workout equipment.", href: "#facilities" },
  { title: ["Clean", "environment"], text: "A comfortable and clean workout space.", href: "#facilities", featured: true },
  { title: ["Fitness", "community"], text: "A welcoming atmosphere for members.", href: "#reviews" },
  { title: ["Air-", "conditioned"], text: "Comfortable workout environment.", href: "#contact" },
];

export function Highlights() {
  return (
    <section id="programs" className="section bg-[linear-gradient(155deg,#0e0e0e_55%,#1d0a07_78%,#450d05)]">
      <div className="shell">
        <SectionHeading label="What we offer" title={<>Discover the <span className="block">Volt Fit experience</span></>}>
          <p className="max-w-sm text-sm leading-relaxed">A welcoming gym in Saravanampatti, built around the things that keep you coming back.</p>
          <Button asChild>
            <ExternalLink href={site.whatsapp}>Ask us anything <ArrowRight /></ExternalLink>
          </Button>
        </SectionHeading>
        <Reveal>
          <ul tabIndex={0} aria-label="Fitness highlights" className="scroller -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 py-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-0 lg:overflow-visible lg:border-l lg:border-line lg:px-0 lg:py-0">
            {items.map(({ title, text, href, featured }, i) => (
              <li key={href + i} className="flex w-[72%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
                <a href={href} className={cn("group flex w-full flex-col border border-line p-6 transition duration-300 hover:-translate-y-1.5 lg:border-l-0", featured ? "border-accent bg-accent" : "bg-card hover:border-accent hover:bg-accent")}>
                  <span className={cn("text-xs font-bold tracking-[0.2em]", featured ? "text-white" : "text-accent-text group-hover:text-white")}>0{i + 1}</span>
                  <span className={cn("my-6 block h-px", featured ? "bg-white/35" : "bg-accent/50 group-hover:bg-white/35")} />
                  <h3 className="display text-xl !leading-[1.05]">{title[0]}<span className="block">{title[1]}</span></h3>
                  <p className={cn("mb-7 mt-5 text-sm leading-relaxed", featured ? "text-white/85" : "text-muted group-hover:text-white/85")}>{text}</p>
                  <span className={cn("mt-auto flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.18em]", featured ? "text-white" : "text-accent-text group-hover:text-white")}>Learn more <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted lg:hidden">Swipe to see all five</p>
        </Reveal>
      </div>
    </section>
  );
}
