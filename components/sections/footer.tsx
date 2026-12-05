import { Star } from "lucide-react";
import { Logo } from "@/components/logo";
import { ExternalLink } from "@/components/external-link";
import { images, type SiteImage } from "@/lib/images";
import { nav, site } from "@/lib/site";

const heading = "mb-5 text-sm font-bold";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:py-16 lg:grid-cols-[1.4fr_0.8fr_1.2fr_0.8fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-xs text-muted">A gym and fitness centre in Saravanampatti, Coimbatore, with helpful trainers and a clean, air-conditioned workout space.</p>
          <ExternalLink href={site.reviews} className="mt-6 inline-flex items-center gap-2 rounded-sm border border-line px-4 py-2.5 text-sm hover:border-accent">
            <Star className="size-4 fill-accent text-accent" aria-hidden="true" /> {site.rating} on Google, {site.reviewCount} reviews
          </ExternalLink>
        </div>
        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="text-muted">
            {nav.map((item) => <li key={item.href}><a href={item.href} className="block py-1.5 hover:text-accent">{item.label}</a></li>)}
          </ul>
        </nav>
        <div className="order-last col-span-2 lg:order-none lg:col-span-1">
          <h2 className={heading}>Visit</h2>
          <address className="not-italic text-muted">{site.address.street},<br />{site.address.locality},<br />{site.address.city}, {site.address.region} – {site.address.postalCode}</address>
          <a href={site.phoneHref} className="mt-4 block hover:text-accent">{site.phoneDisplay}</a>
          <p className="mt-1 text-muted">Closes at {site.closing}</p>
        </div>
        <div>
          <h2 className={heading}>Follow</h2>
          <ul className="space-y-3 text-muted">
            {Object.entries(site.social).map(([name, url]) => (
              <li key={name}>{url ? <ExternalLink href={url} className="hover:text-accent">{name}</ExternalLink> : <span>{name} <small className="text-white/40">(coming soon)</small></span>}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell border-t border-line py-6 text-sm text-muted">
        <details className="mb-4">
          <summary className="cursor-pointer hover:text-accent">Photo credits</summary>
          <ul className="mt-3 space-y-1.5 text-xs">
            {Object.values<SiteImage>(images).map(({ src, alt, credit }) => (
              <li key={src}>
                {credit.source ? <ExternalLink href={credit.source} className="underline">{alt}</ExternalLink> : alt}: {credit.author},{" "}
                {credit.licenseUrl ? <ExternalLink href={credit.licenseUrl} className="underline">{credit.license}</ExternalLink> : credit.license}
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-3xl text-xs">Photographs are illustrative. No pictured person or organisation, including Chris Bumstead, Gymshark or any U.S. military service, is affiliated with or endorses VOLT FIT.</p>
        </details>
        <p>© {new Date().getFullYear()} VOLT FIT. All rights reserved.</p>
      </div>
    </footer>
  );
}
