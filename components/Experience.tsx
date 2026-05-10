"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Gavel, BookOpen, Users, Shield, Trophy, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

interface Milestone {
  year: string;
  title: string;
  body: string;
  icon: LucideIcon;
}

const timeline: Milestone[] = [
  {
    year: "2001",
    title: "Enrolled — Bar Council of Maharashtra & Goa",
    body: "Commenced independent legal practice at the Bombay City Civil Court and District Courts, Mumbai.",
    icon: Gavel,
  },
  {
    year: "2004",
    title: "Specialisation in Civil & Property Litigation",
    body: "Built a robust practice in title disputes, recovery suits, and possession matters across Mumbai's civil courts.",
    icon: BookOpen,
  },
  {
    year: "2008",
    title: "Family Law Practice",
    body: "Expanded into matrimonial disputes, maintenance matters, and succession cases at the Family Court, Mumbai.",
    icon: Users,
  },
  {
    year: "2012",
    title: "Criminal Defence Practice",
    body: "Extended practice to the Sessions Court and Metropolitan Magistrate Courts. Expertise in bail and NI Act cases.",
    icon: Shield,
  },
  {
    year: "2020",
    title: "500+ Cases Milestone",
    body: "Represented clients across a diverse portfolio of civil, criminal, family and commercial matters.",
    icon: Trophy,
  },
  {
    year: "2026",
    title: "25 Years of Active Practice",
    body: "Continuing to serve clients with the same dedication, now with a team of junior advocates and clerks.",
    icon: Sparkles,
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 bg-secondary/40 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Journey"
          title={
            <>
              25 Years of <em className="font-display italic text-accent">Practice</em>
            </>
          }
          description="A quarter-century of disciplined courtroom craft — built one case, one client, one principle at a time."
          align="center"
          className="mx-auto"
        />

        <div ref={containerRef} className="relative mx-auto mt-20 max-w-3xl">
          {/* Vertical track — left side, fixed */}
          <div className="absolute left-[34px] top-2 bottom-2 w-px bg-border md:left-[44px]" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[34px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0 md:left-[44px]"
          />

          <ol className="space-y-6 md:space-y-8">
            {timeline.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.year}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.65,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                  className="relative grid grid-cols-[72px_1fr] items-stretch gap-5 md:grid-cols-[92px_1fr] md:gap-7"
                >
                  {/* Icon node anchored on the timeline */}
                  <div className="relative flex justify-start pt-5 md:pt-6">
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 180 }}
                      className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-card text-accent shadow-md transition-all hover:scale-110 hover:bg-accent hover:text-accent-foreground md:h-[60px] md:w-[60px]"
                    >
                      <Icon className="h-5 w-5 md:h-6 md:w-6" />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: 0.25, duration: 0.6 }}
                    className="group relative rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg md:p-7"
                  >
                    {/* tiny connector tick into the card */}
                    <span className="absolute left-[-10px] top-9 hidden h-px w-[10px] bg-accent/50 md:block" />

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                        {item.year}
                      </span>
                      <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Milestone {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-foreground md:text-[1.6rem]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                      {item.body}
                    </p>
                  </motion.div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
