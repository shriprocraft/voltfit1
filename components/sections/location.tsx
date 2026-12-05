"use client";
import { useEffect, useRef, useState } from "react";
import { Clock, LoaderCircle, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/external-link";
import { site } from "@/lib/site";

export function Location() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <SectionHeading label="Location" title="Find your fitness space." />
        <Reveal className="grid overflow-hidden rounded-sm border border-line bg-card lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col p-7 sm:p-10">
            <h3 className="display text-3xl">Volt <span className="text-accent">Fit</span></h3>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                <address className="not-italic leading-relaxed">VGP Prem Nagar,<br />Saravanampatti,<br />Coimbatore, Tamil Nadu – 641035.<span className="mt-1 block text-sm text-muted">Plus Code: {site.plusCode}</span></address>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <a href={site.phoneHref} className="hover:text-accent">{site.phoneDisplay}</a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>Closes at {site.closing}</span>
              </li>
            </ul>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-auto lg:pt-10">
              <Button asChild><a href={site.phoneHref}><Phone /> Call now</a></Button>
              <Button asChild variant="outline"><ExternalLink href={site.directions}><Navigation /> Get directions</ExternalLink></Button>
              <Button asChild variant="outline" className="sm:col-span-2"><ExternalLink href={site.whatsapp}><MessageCircle /> WhatsApp us</ExternalLink></Button>
            </div>
          </div>
          <MapEmbed />
        </Reveal>
      </div>
    </section>
  );
}

function MapEmbed() {
  const box = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Mount the iframe only when it is close, so its load event is never missed before hydration.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setShow(true);
      observer.disconnect();
    }, { rootMargin: "600px" });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="relative min-h-[20rem] bg-surface lg:min-h-[32rem]">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center gap-3 text-sm text-muted" role="status">
          <LoaderCircle className="size-5 animate-spin text-accent" aria-hidden="true" /> Loading map
        </div>
      )}
      {show && (
        <iframe
          title="Map showing VOLT FIT in Saravanampatti, Coimbatore"
          src={site.mapEmbed}
          onLoad={() => setLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)]"
          style={{ opacity: loaded ? 1 : 0 }}
        />
      )}
    </div>
  );
}
