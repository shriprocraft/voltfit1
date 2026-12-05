import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/photo";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden">
      <Photo image={images.grip} sizes="100vw" className="-z-20 object-[70%_40%] brightness-125 saturate-[0.7]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0E0E0E_10%,rgba(14,14,14,0.7)_55%,rgba(14,14,14,0.1)),linear-gradient(0deg,#0E0E0E,transparent_22%,transparent_78%,#0E0E0E)]" />
      <div className="shell py-20 lg:py-40">
        <Reveal className="max-w-4xl">
          <h2 className="display text-[clamp(1.65rem,7.4vw,4.75rem)]">
            Your fitness. <span className="block">Your discipline.</span> <span className="block text-accent-text">Your transformation.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/75">Take the first step. Your fitness journey starts at Volt Fit.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><ExternalLink href={site.joinWhatsapp}>Join Volt Fit <ArrowRight /></ExternalLink></Button>
            <Button asChild size="lg" variant="outline"><a href="#contact">Contact us</a></Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
