import Image from "next/image";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

/** Fills its (relative, sized) parent. */
export function Photo({ image, sizes, className, priority }: { image: SiteImage; sizes: string; className?: string; priority?: boolean }) {
  return <Image src={image.src} alt={image.alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className={cn("object-cover", className)} />;
}
