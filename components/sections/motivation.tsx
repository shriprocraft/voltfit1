import { ArrowRight, Check } from "lucide-react";
import { Photo } from "@/components/photo";
import { ImageReveal, Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

const frame = "absolute overflow-hidden rounded-sm border shadow-2xl shadow-black";

export function Motivation() {
  return (
    <section className="section relative overflow-hidden bg-[radial-gradient(70%_70%_at_80%_50%,rgba(214,50,30,0.16),transparent_70%)]">
      <div className="shell grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <p className="label mb-5">Fitness motivation</p>
          <h2 className="display text-[clamp(2.25rem,5vw,4.25rem)]">No shortcuts. <span className="block text-accent-text">Just consistency.</span></h2>
          <p className="mt-6 max-w-md text-lg text-muted">Every workout is a step forward. Build discipline, stay consistent and keep working towards your strongest self.</p>
          <ul className="mt-8 space-y-4">
            {["Show up consistently.", "Challenge your limits.", "Make every workout count."].map((point) => (
              <li key={point} className="flex items-center gap-4 text-lg font-semibold">
                <span className="grid size-7 place-items-center rounded-full bg-accent text-white"><Check className="size-4" strokeWidth={3} aria-hidden="true" /></span>
                {point}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-10">
            <ExternalLink href={site.joinWhatsapp}>Start your journey <ArrowRight /></ExternalLink>
          </Button>
        </Reveal>

        <figure className="min-w-0">
          <ImageReveal className="relative aspect-[4/5] sm:aspect-[6/5] lg:aspect-square">
            <div className={`${frame} left-0 top-0 h-[80%] w-[62%] border-white/10`}>
              <Photo image={images.cbum} sizes="(min-width: 1024px) 420px, 62vw" className="object-[50%_30%] contrast-125 saturate-[0.8]" />
            </div>
            <div className={`${frame} right-0 top-[9%] h-[44%] w-[48%] border-white/10`}>
              <Photo image={images.grip} sizes="(min-width: 1024px) 330px, 48vw" className="object-[65%_50%] contrast-125" />
            </div>
            <div className={`${frame} bottom-0 right-[7%] h-[52%] w-[47%] border-2 border-accent`}>
              <Photo image={images.plates} sizes="(min-width: 1024px) 320px, 47vw" className="object-[40%_50%] contrast-110" />
            </div>
          </ImageReveal>
          <figcaption className="mt-3 text-[0.7rem] text-white/55">Chris Bumstead (left) is not affiliated with and does not endorse VOLT FIT. Photo: Gymshark, CC BY 3.0.</figcaption>
        </figure>
      </div>
    </section>
  );
}
