/**
 * Every photograph on the site is declared here. To swap one (for example with
 * real photos of VOLT FIT), drop the file in /public/images and edit its entry.
 * Keep `credit` accurate: CC BY images legally require it.
 */
export type SiteImage = {
  src: string;
  alt: string;
  credit: { author: string; license: string; source?: string; licenseUrl?: string };
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const pd = (author: string, file: string) => ({ author, license: "Public domain", source: commons(file) });
const club = "Join_the_club,_Cherry_Point_weight_lifters_have_goals_to_achieve_in_the_gym_";

export const images = {
  cbum: {
    src: "/images/cbum.webp",
    alt: "Bodybuilder Chris Bumstead seated in a dimly lit gym",
    credit: {
      author: "Gymshark (cropped and masked)",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: commons("Chris_Bumstead_on_Gymshark.jpg"),
    },
  },
  hero: {
    src: "/images/hero.webp",
    alt: "Chris Bumstead training with dumbbells",
    // Supplied by the site owner. Source and usage rights have NOT been verified: confirm before going live.
    credit: { author: "Supplied by the site owner (background removed)", license: "rights not verified" },
  },
  squat: {
    src: "/images/squat.webp",
    alt: "Lifter bracing under a loaded barbell during a heavy squat",
    credit: pd("U.S. Air Force / A1C Jordan Gonzalez", "Skelton_Gym_Powerlifting_Competition_2023_(7739739).jpg"),
  },
  spotters: {
    src: "/images/spotters.webp",
    alt: "Two spotters standing by while a lifter bench presses",
    credit: pd("U.S. Air Force / A1C Jordan Gonzalez", "Skelton_Gym_Powerlifting_Competition_2023_(7739742).jpg"),
  },
  plates: {
    src: "/images/plates.webp",
    alt: "Athlete loading black weight plates onto a barbell",
    credit: pd("U.S. Air Force / SrA Haiden Morris", "2025_Skelton_Gym_Powerlifting_Competition_(9326219).jpg"),
  },
  grip: {
    src: "/images/grip.webp",
    alt: "Close view of a hand gripping a barbell",
    credit: pd("U.S. Marine Corps / LCpl Cory D. Polom", `${club}130307-M-EY704-021.jpg`),
  },
  bench: {
    src: "/images/bench.webp",
    alt: "Man bench pressing a barbell in a busy weight room",
    credit: pd("U.S. Marine Corps / LCpl Cory D. Polom", "Competing_To_Be_Top_Dog,_Bench_press_club_lifts_morale,_strengthens_motivation_130311-M-EY704-054.jpg"),
  },
  rack: {
    src: "/images/rack.webp",
    alt: "Loaded barbell resting on a bench press rack",
    credit: pd("U.S. Marine Corps / LCpl Cory D. Polom", `${club}130307-M-EY704-019.jpg`),
  },
} satisfies Record<string, SiteImage>;
