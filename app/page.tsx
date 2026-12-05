import { Navbar } from "@/components/navbar";
import { About } from "@/components/sections/about";
import { CallToAction } from "@/components/sections/cta";
import { Facilities } from "@/components/sections/facilities";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { Location } from "@/components/sections/location";
import { Motivation } from "@/components/sections/motivation";
import { Newsletter } from "@/components/sections/newsletter";
import { Reviews } from "@/components/sections/reviews";
import { site } from "@/lib/site";

// aggregateRating is deliberately omitted: Google ignores self-published ratings in LocalBusiness markup.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: "+919500238099",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.locality}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  hasMap: site.directions,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Facilities />
        <Motivation />
        <Reviews />
        <CallToAction />
        <Location />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
