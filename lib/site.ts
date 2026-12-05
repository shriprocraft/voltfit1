/** Single source of truth for business details. Only verified facts belong here. */
const plusCode = "32V7+RV Coimbatore";

export const site = {
  name: "VOLT FIT",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com").replace(/\/$/, ""),
  title: "VOLT FIT | Gym in Saravanampatti, Coimbatore",
  description:
    "VOLT FIT is a gym and fitness centre at VGP Prem Nagar, Saravanampatti, Coimbatore. Rated 4.9 on Google from 113 reviews. Air-conditioned, clean, with helpful trainers.",
  keywords: [
    "Gym in Saravanampatti Coimbatore",
    "Best Gym in Saravanampatti",
    "Gym near VGP Prem Nagar",
    "Fitness Centre in Saravanampatti",
    "Gym in Coimbatore",
    "Fitness Centre near me",
  ],
  address: {
    street: "VGP Prem Nagar",
    locality: "Saravanampatti",
    city: "Coimbatore",
    region: "Tamil Nadu",
    postalCode: "641035",
    country: "IN",
  },
  plusCode,
  phoneDisplay: "+91 95002 38099",
  phoneHref: "tel:+919500238099",
  rating: "4.9",
  reviewCount: 113,
  closing: "9 PM",
  whatsapp:
    "https://wa.me/919500238099?text=Hi%20Volt%20Fit%2C%20I%20would%20like%20to%20know%20more%20about%20your%20gym.",
  joinWhatsapp: "https://wa.me/919500238099?text=Hi%20Volt%20Fit%2C%20I%20would%20like%20to%20join%20your%20gym.",
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(plusCode)}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(plusCode)}&z=17&hl=en&output=embed`,
  reviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("VOLT FIT Gym Saravanampatti Coimbatore")}`,
  /** Paste profile URLs here. Empty entries render as inactive "coming soon" items. */
  social: { Instagram: "", Facebook: "", YouTube: "" } as Record<string, string>,
} as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Facilities", href: "#facilities" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;
