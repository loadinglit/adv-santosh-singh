"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

const details: { key: string; val: React.ReactNode }[] = [
  { key: "Enrolled", val: "Bar Council of Maharashtra & Goa" },
  { key: "Practice Since", val: "2001 (25 Years)" },
  { key: "Primary Court", val: "Bombay City Civil Court, Mumbai" },
  { key: "Other Courts", val: "District Courts, Metropolitan Magistrate Courts" },
  { key: "Associated With", val: "M.V. Kini & Co." },
  { key: "Languages", val: "Hindi, English, Marathi" },
  { key: "Phone", val: "+91 93253 92211" },
  { key: "Email", val: "santoshs_1975@yahoo.com" },
  {
    key: "LinkedIn",
    val: (
      <a
        href="https://www.linkedin.com/in/santosh-singh-8450b521/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent hover:underline"
      >
        linkedin.com/in/santosh-singh
      </a>
    ),
  },
  { key: "Location", val: "Mumbai, Maharashtra" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 bg-secondary/40 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Who I Am"
          title={<>About the <em className="font-display italic text-accent">Advocate</em></>}
          align="center"
          className="mx-auto"
        />

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
            className="space-y-7"
          >
            <p className="font-display text-2xl leading-snug text-foreground md:text-3xl">
              Adv. Santosh Singh has been practising civil and criminal litigation at the
              Bombay City Civil Court and District Courts of Mumbai for over{" "}
              <span className="text-accent">25 years</span>.
            </p>
            <p className="text-lg leading-relaxed text-foreground/80">
              Known for his meticulous case preparation, sharp legal acumen, and unwavering
              commitment to his clients, he has successfully represented individuals, families,
              and businesses across a wide spectrum of legal matters — from complex property
              disputes and civil recovery suits to criminal defence and family law matters.
            </p>
            <p className="text-lg leading-relaxed text-foreground/80">
              His practice is built on a foundation of trust and transparency. Clients return
              not only for his expertise but for his straightforward counsel, personal
              attention to every case, and his ability to explain complex legal proceedings in
              plain language.
            </p>
            <p className="text-lg leading-relaxed text-foreground/80">
              He has long been associated with{" "}
              <strong className="text-foreground">M.V. Kini &amp; Co.</strong>, one of
              India&rsquo;s established full-service law firms, contributing to its civil and
              commercial litigation practice in Mumbai.
            </p>

            <div className="relative mt-8 rounded-2xl border-l-4 border-accent bg-card/80 px-8 py-7 backdrop-blur-sm">
              <Quote className="absolute right-6 top-6 h-6 w-6 text-accent/40" />
              <p className="font-display text-xl italic leading-relaxed text-foreground md:text-2xl">
                &ldquo;Every client deserves honest advice and a fearless advocate. That has
                been my commitment for 25 years.&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <Card className="overflow-hidden">
              <div className="border-b border-border bg-secondary/60 px-7 py-5">
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  Professional Details
                </h3>
              </div>
              <ul className="divide-y divide-border">
                {details.map((row, i) => (
                  <motion.li
                    key={row.key}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.04 * i, duration: 0.45 }}
                    className="flex flex-col gap-1 px-7 py-4 transition-colors hover:bg-secondary/40 md:flex-row md:items-center md:justify-between md:gap-6"
                  >
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      {row.key}
                    </span>
                    <span className="text-base font-medium text-foreground md:text-right">
                      {row.val}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
