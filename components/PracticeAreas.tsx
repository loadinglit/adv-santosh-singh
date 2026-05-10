"use client";

import { motion } from "framer-motion";
import {
  Scale,
  Home,
  Users,
  Shield,
  FileCheck,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

interface Area {
  id: string;
  icon: LucideIcon;
  title: string;
  short: string;
  details: string[];
}

const areas: Area[] = [
  {
    id: "civil",
    icon: Scale,
    title: "Civil Litigation",
    short: "Recovery suits, injunctions and declaratory matters across Mumbai's civil courts.",
    details: [
      "Suits for recovery of money, immovable property and possession",
      "Permanent and temporary injunctions, declaratory reliefs",
      "Appeals, revisions and writ petitions arising from civil proceedings",
      "Practice before Bombay City Civil Court and District Courts",
    ],
  },
  {
    id: "property",
    icon: Home,
    title: "Property Disputes",
    short: "Title disputes, possession matters, and landlord–tenant conflicts.",
    details: [
      "Title disputes, partition suits and adverse possession claims",
      "Society / co-operative housing disputes and conveyance",
      "Landlord-tenant matters under the Maharashtra Rent Control Act",
      "Sale-deed verification, due diligence and conveyancing",
    ],
  },
  {
    id: "family",
    icon: Users,
    title: "Family Law",
    short: "Divorce, maintenance, custody and succession handled with sensitivity.",
    details: [
      "Mutual consent and contested divorce proceedings",
      "Maintenance under Section 125 CrPC and the HMA",
      "Child custody, guardianship and visitation arrangements",
      "Succession certificates, probate and letter of administration",
    ],
  },
  {
    id: "criminal",
    icon: Shield,
    title: "Criminal Defence",
    short: "Bail, anticipatory bail, trials and appeals across Mumbai courts.",
    details: [
      "Regular bail and anticipatory bail applications",
      "Defence in Sessions Court and Metropolitan Magistrate trials",
      "Quashing petitions before the Bombay High Court (instructed)",
      "FIR strategy, charge-sheet analysis and cross-examination",
    ],
  },
  {
    id: "ni-act",
    icon: FileCheck,
    title: "Cheque Dishonour (NI Act)",
    short: "Section 138 matters — for both complainants and the accused.",
    details: [
      "Issuance and reply to statutory demand notices",
      "Filing complaints under Section 138 of the NI Act",
      "Defence in Section 138 trials and compounding strategies",
      "Recovery suits running parallel to NI Act prosecutions",
    ],
  },
  {
    id: "commercial",
    icon: Briefcase,
    title: "Commercial Dispute",
    short: "Contract enforcement, recovery, and commercial court matters.",
    details: [
      "Breach of contract claims, specific performance and damages",
      "Recovery of dues, supply-of-goods and service-agreement disputes",
      "Matters before the Commercial Division and arbitration disputes",
      "Drafting and vetting of commercial contracts and MoUs",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function PracticeAreas() {
  return (
    <section
      id="practice"
      className="relative scroll-mt-24 py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Areas of Law"
          title={
            <>
              Practice <em className="font-display italic text-accent">Areas</em>
            </>
          }
          description="Comprehensive legal representation across civil, criminal, family and commercial matters — with two and a half decades of courtroom experience."
          align="center"
          className="mx-auto"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto mt-16 grid max-w-5xl gap-4"
        >
          <Accordion type="single" collapsible defaultValue="civil" className="space-y-4">
            {areas.map((area) => {
              const Icon = area.icon;
              return (
                <motion.div key={area.id} variants={itemVariants}>
                  <AccordionItem value={area.id}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-all group-data-[state=open]:bg-accent group-data-[state=open]:text-accent-foreground group-data-[state=open]:scale-105">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="flex flex-col">
                          <span className="font-display text-xl font-semibold md:text-2xl">
                            {area.title}
                          </span>
                          <span className="mt-1 text-sm font-normal text-muted-foreground">
                            {area.short}
                          </span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="ml-[68px] grid gap-3 md:grid-cols-2">
                        {area.details.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-3 rounded-xl bg-secondary/50 p-4 text-[15px] leading-relaxed"
                          >
                            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-16 max-w-3xl rounded-2xl border border-border bg-card/70 p-8 text-center backdrop-blur-sm md:p-10"
        >
          <p className="font-display text-xl text-foreground md:text-2xl">
            Not sure which area applies to your matter?
          </p>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            Call or WhatsApp for a complimentary initial discussion.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href="https://wa.me/919325392211?text=Hello%20Adv.%20Santosh%20Singh%2C%20I%20have%20a%20legal%20query."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp +91 93253 92211
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+919325392211">Call Chambers</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
