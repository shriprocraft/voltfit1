import { AirVent, ArrowRight, Dumbbell, Flame, Sparkles, UserCheck, Users } from "lucide-react";
import { Photo } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const cards = [
  { icon: Flame, tag: "Space", title: "Workout environment", text: "A welcoming space that helps you focus and stay consistent.", image: images.bench, crop: "object-center" },
  { icon: Dumbbell, tag: "Gear", title: "Equipment", text: "Workout equipment kept well maintained and in great condition.", image: images.rack, crop: "object-center" },
  { icon: UserCheck, tag: "People", title: "Trainer support", text: "Helpful trainers on hand to support your workouts.", image: images.spotters, crop: "object-[50%_45%]", featured: true },
  { icon: Sparkles, tag: "Hygiene", title: "Clean workout space", text: "Members regularly mention how clean the gym is.", image: images.plates, crop: "object-center" },
  { icon: AirVent, tag: "Comfort", title: "Air-conditioned facility", text: "Train in comfort, even on warm Coimbatore days.", image: images.grip, crop: "object-[65%_50%]" },
  { icon: Users, tag: "Community", title: "Fitness community", text: "Friendly, polite staff and a welcoming atmosphere for members.", image: images.squat, crop: "object-[50%_25%]" },
];

export function Facilities() {
  return (
    <section id="facilities" className="section">
      <div className="shell">
        <SectionHeading label="Our facilities" title={<>Every detail. <span className="block">Built for fitness.</span></>}>
          <Button asChild variant="outline">
            <ExternalLink href={site.whatsapp}>Ask about a visit <ArrowRight /></ExternalLink>
          </Button>
        </SectionHeading>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, tag, title, text, image, crop, featured }, i) => (
            <li key={title} className="flex">
              <Reveal delay={(i % 3) * 0.08} className="flex w-full">
                <article className={cn("group flex w-full flex-col overflow-hidden rounded-sm border transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_45px_-12px_rgba(214,50,30,0.7)]", featured ? "border-accent bg-accent" : "border-line bg-card hover:border-accent/70")}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo image={image} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className={cn("brightness-110 saturate-[0.65] transition duration-700 group-hover:scale-105", crop)} />
                    <div aria-hidden="true" className="absolute inset-0 bg-accent/25 mix-blend-multiply" />
                  </div>
                  <div className="flex grow flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className={cn("rounded-sm px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em]", featured ? "bg-black/25" : "bg-accent")}>{tag}</span>
                      <Icon className={cn("size-6 transition-transform group-hover:scale-110", featured ? "text-white" : "text-accent-text")} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold leading-tight">{title}</h3>
                    <p className={cn("mt-3 text-sm leading-relaxed", featured ? "text-white/90" : "text-muted")}>{text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Photographs are illustrative and do not show the VOLT FIT premises.</p>
      </div>
    </section>
  );
}
