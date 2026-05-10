"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight, Scale, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stats = [
  { num: "25+", lbl: "Years of Practice" },
  { num: "500+", lbl: "Cases Handled" },
  { num: "06", lbl: "Practice Areas" },
  { num: "100%", lbl: "Client Dedication" },
];

const fade = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Decorative blurred warm orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-32 right-0 h-[420px] w-[420px] rounded-full bg-sand-300/30 blur-3xl dark:bg-sand-700/20" />
      </div>

      {/* Subtle ornamental § */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-4%] top-1/3 select-none font-display text-[28rem] leading-none text-accent/5 dark:text-accent/10"
      >
        §
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-10">
        <div>
          <motion.div initial="hidden" animate="visible" variants={fade} custom={0}>
            <Badge variant="accent">
              <Sparkles className="h-3 w-3" />
              District Court &amp; City Civil Court Advocate
            </Badge>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={1}
            className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]"
          >
            Adv. Santosh
            <br />
            <span className="shimmer-text italic">Singh</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={2}
            className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl"
          >
            Advocate · Bombay City Civil Court &amp; District Courts, Mumbai
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={3}
            className="mt-8 h-px w-24 bg-gradient-to-r from-accent to-transparent"
          />

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={4}
            className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/85 md:text-[19px]"
          >
            Trusted legal counsel with over <strong className="text-foreground">25 years</strong> of
            experience. Dedicated to protecting your rights with clarity, integrity, and
            determination at every step of the court process.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={5}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button asChild variant="accent" size="lg">
              <a href="#contact">
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <a
                href="https://wa.me/919325392211?text=Hello%20Adv.%20Santosh%20Singh%2C%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#practice">View Practice Areas</a>
            </Button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={6}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground"
          >
            <a
              href="tel:+919325392211"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              +91 93253 92211
            </a>
            <a
              href="mailto:santoshs_1975@yahoo.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              santoshs_1975@yahoo.com
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative h-[360px] w-[360px] md:h-[440px] md:w-[440px]">
            {/* Layered rings */}
            <div className="absolute inset-0 rounded-full border border-accent/30" />
            <div className="absolute inset-4 rounded-full border border-border" />
            <div className="absolute inset-8 overflow-hidden rounded-full border border-accent/40 bg-gradient-to-br from-sand-100 to-sand-200 shadow-2xl dark:from-sand-800 dark:to-sand-900">
              <Image
                src="/photo.png"
                alt="Adv. Santosh Singh"
                fill
                priority
                className="object-cover"
                sizes="440px"
              />
            </div>

            {/* 25+ years chip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute -bottom-3 -left-3 flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-4 shadow-xl backdrop-blur"
            >
              <span className="font-display text-3xl font-semibold leading-none text-accent">25+</span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Years
              </span>
            </motion.div>

            {/* Court chip */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="absolute -right-2 top-6 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium shadow-lg"
            >
              <Scale className="h-4 w-4 text-accent" />
              Bombay City Civil Court
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative mx-auto mt-24 max-w-7xl px-6 lg:px-10"
      >
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.lbl}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="flex flex-col items-center justify-center bg-card px-6 py-8 text-center transition-colors hover:bg-secondary"
            >
              <span className="font-display text-4xl font-semibold leading-none tracking-tight text-foreground md:text-5xl">
                {s.num}
              </span>
              <span className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {s.lbl}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
