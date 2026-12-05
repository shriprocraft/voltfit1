"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { ExternalLink } from "./external-link";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300", scrolled || open ? "border-line bg-bg/95 backdrop-blur" : "border-transparent")}>
      <div className="shell flex h-[4.5rem] items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="relative py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform hover:text-white hover:after:scale-x-100">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="h-11 max-[359px]:px-2.5 max-[359px]:tracking-wider">
            <ExternalLink href={site.joinWhatsapp}>Join now</ExternalLink>
          </Button>
          <button type="button" className="grid size-11 place-items-center rounded-sm border border-white/20 lg:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-bg lg:hidden">
            <div className="shell flex flex-col py-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="display border-b border-line py-5 text-3xl hover:text-accent"
                  onClick={() => {
                    // Release the scroll lock before the browser follows the anchor.
                    document.body.style.overflow = "";
                    setOpen(false);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <Button asChild variant="outline" className="mt-6">
                <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
