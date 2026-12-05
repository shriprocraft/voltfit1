import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/photo";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

const stats = [
  { value: site.rating, unit: "★", text: "Google rating. Out of 5, as rated on our Google listing.", style: "rounded-tl-3xl bg-gradient-to-br from-[#7d1709]/90 to-[#ee2a0e]/90" },
  { value: String(site.reviewCount), unit: "", text: "Member reviews. Shared on Google by people who train here.", style: "rounded-br-3xl bg-gradient-to-br from-[#b4766c]/70 to-[#e8432c]/85" },
];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,transparent_70%,rgba(20,4,2,0.35)),radial-gradient(75%_75%_at_64%_88%,#e02a0b,transparent_70%),radial-gradient(60%_55%_at_55%_0%,#b81f08,transparent_75%),linear-gradient(90deg,#170805,#4a1006_45%,#5c1307)]">
      {/* Giant wordmark behind the athlete */}
      <div aria-hidden="true" className="display pointer-events-none absolute inset-x-0 top-24 -z-10 select-none bg-gradient-to-b from-[#9a1f0c]/85 to-[#3a0b04]/45 bg-clip-text px-[3vw] text-[34vw] !leading-[0.8] text-transparent lg:text-[min(21vw,19rem)]">
        <span className="block">VOLT</span>
        <span className="block text-right">FIT</span>
      </div>

      <div className="shell relative flex flex-col lg:h-[clamp(44rem,100svh,58rem)] lg:justify-center">
        <div className="unveil relative mx-auto mt-[4.5rem] h-[clamp(14rem,calc(100svh-26.5rem),27rem)] w-full max-lg:[mask-image:linear-gradient(180deg,#000_70%,transparent)] sm:h-[34rem] lg:absolute lg:bottom-0 lg:left-[37%] lg:mt-0 lg:aspect-[1229/1254] lg:h-[88%] lg:w-auto">
          <Photo image={images.hero} sizes="(min-width: 1024px) 800px, 100vw" priority className="!object-contain object-bottom drop-shadow-[0_0_40px_rgba(0,0,0,0.45)]" />
        </div>

        <div className="relative z-10 -mt-16 pb-7 lg:mt-20 lg:max-w-[40rem] lg:pb-0">
          <p className="rise label mb-4 lg:mb-6 !text-[#ff8f7d]">VOLT FIT · Saravanampatti</p>
          <h1 className="rise display text-[clamp(2.75rem,12vw,5.25rem)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] [animation-delay:80ms] lg:text-[clamp(3.5rem,5.6vw,5.25rem)]">
            Build your <span className="block">strongest</span> version.
          </h1>
          <p className="rise mt-4 max-w-[21rem] lg:mt-6 leading-relaxed text-white/75 [animation-delay:160ms]">
            Push beyond limits. Build discipline. Transform your fitness journey in an environment designed to keep you moving forward.
          </p>
          <div className="rise mt-6 flex flex-col items-stretch gap-1 lg:mt-8 [animation-delay:240ms] sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <ExternalLink href={site.joinWhatsapp}>Start your journey <ArrowRight /></ExternalLink>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#programs">Explore Volt Fit</a>
            </Button>
          </div>
        </div>

        <div className="rise relative z-10 mb-8 grid grid-cols-2 gap-3 [animation-delay:400ms] lg:absolute lg:bottom-20 lg:right-10 lg:mb-0 lg:w-[23rem]">
          {stats.map((stat) => (
            <ExternalLink key={stat.value} href={site.reviews} className={`rounded-sm border border-white/10 p-4 backdrop-blur-md transition-transform hover:-translate-y-1 sm:p-5 ${stat.style}`}>
              <span className="block font-display text-5xl font-light italic tracking-tighter sm:text-6xl">{stat.value}<span className="ml-1 text-3xl not-italic">{stat.unit}</span></span>
              <span className="mt-2 block text-xs leading-snug text-white/90 sm:mt-3 sm:text-sm">{stat.text}</span>
            </ExternalLink>
          ))}
        </div>

        <p className="relative z-10 pb-4 text-[0.7rem] leading-snug text-white/75 lg:absolute lg:bottom-4 lg:right-10 lg:max-w-[23rem] lg:pb-0 lg:text-right">
          Pictured: Chris Bumstead, who is not affiliated with and does not endorse VOLT FIT.
        </p>
      </div>
    </section>
  );
}
