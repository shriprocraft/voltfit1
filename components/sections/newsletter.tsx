"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ExternalLink } from "@/components/external-link";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * FRONTEND PLACEHOLDER: no email service is configured, so nothing is sent or stored.
 * To go live, post `email` to your provider here, add a busy state on the button,
 * and replace the notice below.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [invalid, setInvalid] = useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL.test(value)) {
      setInvalid(true);
      toast.error(value ? "That email looks incomplete. Use the format name@example.com." : "Enter your email address first.");
      return;
    }
    setInvalid(false);
    toast.info("Sign-ups aren’t open yet, so your email was not saved. Message us on WhatsApp for updates.");
  }

  return (
    <section className="pb-[clamp(3.5rem,8vw,7rem)]" aria-labelledby="newsletter-title">
      <div className="shell">
        <Reveal className="grid gap-10 rounded-sm bg-accent p-7 text-white sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
          <div>
            <h2 id="newsletter-title" className="display h2">Stay strong. <span className="block">Stay inspired.</span></h2>
            <p className="mt-5 max-w-md text-lg font-medium text-white/85">Get fitness inspiration, workout updates and news from Volt Fit.</p>
          </div>
          <div>
            <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="email" className="sr-only">Email address</label>
              <Input id="email" type="email" autoComplete="email" placeholder="Email, e.g. name@example.com" value={email} onChange={(e) => { setEmail(e.target.value); setInvalid(false); }} aria-invalid={invalid} aria-describedby="newsletter-note" className="border-white/50 bg-white text-bg placeholder:text-bg/55 focus-visible:outline-white aria-[invalid=true]:border-4 aria-[invalid=true]:border-yellow-300 sm:flex-1" />
              <Button type="submit" variant="dark" size="lg" className="focus-visible:outline-white">Subscribe</Button>
            </form>
            <p id="newsletter-note" className="mt-4 text-sm font-semibold">
              Preview form: email sign-up is not connected yet and nothing is stored. <ExternalLink href={site.whatsapp} className="underline">Ask us on WhatsApp</ExternalLink>.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
