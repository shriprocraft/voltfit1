import { ArrowRight, Check } from "lucide-react";
import { Photo } from "@/components/photo";
import { ImageReveal, Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/images";

export function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="shell grid items-center gap-9 lg:grid-cols-2 lg:gap-20">
        <ImageReveal className="relative aspect-square overflow-hidden rounded-sm border border-line sm:aspect-[4/3] lg:aspect-[5/6]">
          <Photo image={images.squat} sizes="(min-width: 1024px) 600px, 100vw" className="object-[50%_25%] saturate-[0.7] contrast-110" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
          <div aria-hidden="true" className="absolute bottom-0 left-0 h-1.5 w-2/5 bg-accent" />
        </ImageReveal>
        <Reveal>
          <p className="label mb-5">About Volt Fit</p>
          <h2 className="display h2">More than a gym. <span className="block text-muted">It’s your commitment.</span></h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            At Volt Fit, we believe fitness is built through consistency, discipline and the right environment. Our focus is to provide a welcoming workout space with helpful trainers and well-maintained equipment.
          </p>
          <ul className="mt-8 border-t border-line">
            {["Supportive environment", "Trainer assistance", "Quality workout equipment"].map((point) => (
              <li key={point} className="flex items-center gap-4 border-b border-line py-4 text-lg font-semibold">
                <Check className="size-5 text-accent" aria-hidden="true" /> {point}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-9">
            <a href="#facilities">Discover more <ArrowRight /></a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
