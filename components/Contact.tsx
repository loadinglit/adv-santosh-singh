"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, Loader2 } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/santoshs_1975@yahoo.com";

const details = [
  {
    icon: MapPin,
    label: "Chambers",
    value: (
      <>
        Bombay City Civil Court,
        <br />
        Kala Ghoda, Fort,
        <br />
        Mumbai – 400 032, Maharashtra
      </>
    ),
  },
  {
    icon: Phone,
    label: "Phone",
    value: <a href="tel:+919325392211" className="hover:text-accent">+91 93253 92211</a>,
  },
  {
    icon: Mail,
    label: "Email",
    value: (
      <a href="mailto:santoshs_1975@yahoo.com" className="hover:text-accent break-all">
        santoshs_1975@yahoo.com
      </a>
    ),
  },
  {
    icon: Clock,
    label: "Consultation Hours",
    value: (
      <>
        Monday – Saturday
        <br />
        10:00 AM – 6:00 PM
      </>
    ),
  },
];

type Status = "idle" | "submitting" | "success" | "activation-pending" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      const message = String(data?.message || "");
      const isActivation =
        /activat/i.test(message) || res.status === 422 || data?.success === "false";

      if (isActivation) {
        setStatus("activation-pending");
        return;
      }
      if (!res.ok || data?.success === false) {
        throw new Error(message || `Server returned ${res.status}`);
      }
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please WhatsApp instead.");
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <>
              Contact <em className="font-display italic text-accent">Chambers</em>
            </>
          }
          description="Available for consultations on working days. WhatsApp is the fastest way to reach the chambers."
          align="center"
          className="mx-auto"
        />

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {details.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="flex items-start gap-5 rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md md:p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
                      {d.label}
                    </p>
                    <div className="mt-2 text-base leading-relaxed text-foreground md:text-[17px]">
                      {d.value}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Button asChild variant="whatsapp" size="lg" className="w-full">
                <a
                  href="https://wa.me/919325392211?text=Hello%20Adv.%20Santosh%20Singh%2C%20I%20would%20like%20to%20book%20a%20legal%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full">
                <a
                  href="https://www.linkedin.com/in/santosh-singh-8450b521/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedinIcon className="h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Card className="overflow-hidden">
              <div className="border-b border-border bg-secondary/60 px-7 py-6 md:px-8 md:py-7">
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  Send an Enquiry
                </h3>
                <p className="mt-2 text-base text-muted-foreground">
                  Submit your details and Adv. Santosh Singh will reach out within one working day.
                </p>
              </div>

              {status === "success" ? (
                <div className="flex flex-col items-center gap-4 px-7 py-16 text-center md:px-10">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h4 className="font-display text-2xl font-semibold tracking-tight">
                    Enquiry sent
                  </h4>
                  <p className="max-w-sm text-base text-muted-foreground">
                    Thank you. Adv. Santosh Singh has been notified and will respond within one
                    working day. For urgent matters, please WhatsApp{" "}
                    <strong className="text-foreground">+91 93253 92211</strong>.
                  </p>
                  <Button variant="outline" onClick={() => setStatus("idle")}>
                    Send another enquiry
                  </Button>
                </div>
              ) : status === "activation-pending" ? (
                <div className="flex flex-col items-center gap-4 px-7 py-14 text-center md:px-10">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Mail className="h-7 w-7" />
                  </span>
                  <h4 className="font-display text-2xl font-semibold tracking-tight">
                    Almost there — one-time chambers setup
                  </h4>
                  <p className="max-w-md text-base text-muted-foreground">
                    Your enquiry has been queued. The chambers email{" "}
                    <strong className="text-foreground">santoshs_1975@yahoo.com</strong> needs to
                    confirm delivery once. Please WhatsApp{" "}
                    <a
                      href="https://wa.me/919325392211?text=Hi%20Adv.%20Santosh%20Singh%2C%20I%20just%20submitted%20an%20enquiry%20on%20your%20website."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-whatsapp underline-offset-4 hover:underline"
                    >
                      +91 93253 92211
                    </a>{" "}
                    so your matter is handled today — every future enquiry will deliver instantly.
                  </p>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <Button asChild variant="whatsapp">
                      <a
                        href="https://wa.me/919325392211?text=Hi%20Adv.%20Santosh%20Singh%2C%20I%20just%20submitted%20an%20enquiry%20on%20your%20website."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp now
                      </a>
                    </Button>
                    <Button variant="outline" onClick={() => setStatus("idle")}>
                      Close
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 p-7 md:p-8">
                  {/* FormSubmit configuration fields */}
                  <input type="hidden" name="_subject" value="New enquiry from website — Adv. Santosh Singh" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

                  <div>
                    <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <Input name="name" placeholder="Your full name" required />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                      Phone Number <span className="text-accent">*</span>
                    </label>
                    <Input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                      Email
                    </label>
                    <Input name="email" type="email" placeholder="you@example.com" />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                      Matter Type
                    </label>
                    <select
                      name="matter"
                      className="flex h-12 w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-accent transition-all"
                      defaultValue=""
                    >
                      <option value="" disabled>Select a practice area</option>
                      <option>Civil Litigation</option>
                      <option>Property Dispute</option>
                      <option>Family Law</option>
                      <option>Criminal Defence</option>
                      <option>Cheque Dishonour (NI Act)</option>
                      <option>Commercial Dispute</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                      Brief Description
                    </label>
                    <Textarea
                      name="description"
                      rows={4}
                      placeholder="Briefly describe your legal matter..."
                    />
                  </div>

                  {status === "error" && (
                    <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      Could not submit. {errorMsg} You can also WhatsApp{" "}
                      <a href="https://wa.me/919325392211" className="underline" target="_blank" rel="noreferrer">
                        +91 93253 92211
                      </a>.
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    className="w-full"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Enquiry
                      </>
                    )}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    Submissions are sent directly to chambers. We respond within one working day.
                  </p>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
