"use client";

import { motion } from "framer-motion";
import { Quote, Newspaper, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  matter: string;
}

interface MediaMention {
  outlet: string;
  date: string;
  title: string;
  href?: string;
}

/**
 * NOTE: replace these with actual client quotes and verified press mentions
 * before publishing. Defamation/regulatory risk lives here — keep it accurate.
 */
const testimonials: Testimonial[] = [
  {
    quote:
      "Adv. Santosh Singh handled our property title dispute with extraordinary diligence. He explained every step in plain language and stood his ground in court. We finally got the relief we had waited years for.",
    name: "R. Sharma",
    role: "Client",
    matter: "Property Title Dispute, Bombay City Civil Court",
  },
  {
    quote:
      "What sets him apart is honesty. He told us when our case was strong and where it was weak — and then he fought it with full conviction. A senior advocate in the truest sense of the word.",
    name: "A. Mehta",
    role: "Client",
    matter: "Civil Recovery Suit",
  },
  {
    quote:
      "We approached him for a sensitive matrimonial matter. He was patient, dignified, and protected us through every hearing. The outcome was exactly what we needed.",
    name: "Family client (name withheld)",
    role: "Client",
    matter: "Family Law, Family Court Mumbai",
  },
];

const mediaMentions: MediaMention[] = [
  {
    outlet: "Press coverage — 2011",
    date: "2011",
    title:
      "Featured in Mumbai press for representation in a landmark women-rights matter (NSP case).",
    // href: "https://example.com/replace-with-actual-article-url",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-24 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Voices"
          title={
            <>
              Client &amp; <em className="font-display italic text-accent">Press</em>
            </>
          }
          description="A small selection from clients who have entrusted their matters to chambers, alongside notable media coverage."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name + i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            >
              <Card className="flex h-full flex-col gap-6 p-7 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg md:p-8">
                <Quote className="h-8 w-8 text-accent/60" />
                <p className="flex-1 font-display text-lg leading-relaxed text-foreground md:text-[19px]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="border-t border-border pt-5">
                  <p className="font-display text-base font-semibold tracking-tight text-foreground">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {t.matter}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Media mentions */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent">
              <Newspaper className="h-5 w-5" />
            </span>
            <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Media Mentions
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {mediaMentions.map((m, i) => {
              const Element = m.href ? "a" : "div";
              return (
                <motion.div
                  key={m.outlet + i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: 0.06 * i, duration: 0.5 }}
                >
                  <Element
                    {...(m.href
                      ? { href: m.href, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-start justify-between gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md md:p-7"
                  >
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
                        {m.outlet} · {m.date}
                      </p>
                      <p className="mt-2 font-display text-lg font-medium leading-snug text-foreground">
                        {m.title}
                      </p>
                    </div>
                    {m.href && (
                      <ExternalLink className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" />
                    )}
                  </Element>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
