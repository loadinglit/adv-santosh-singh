import { Phone, Mail, MessageCircle } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/icons";

const links = [
  ["About", "#about"],
  ["Practice Areas", "#practice"],
  ["Experience", "#experience"],
  ["Voices", "#testimonials"],
  ["Contact", "#contact"],
] as const;

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">
              Adv. Santosh Singh
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Advocate &amp; Legal Consultant — Mumbai
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <a
              href="tel:+919325392211"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              +91 93253 92211
            </a>
            <a
              href="mailto:santoshs_1975@yahoo.com"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              santoshs_1975@yahoo.com
            </a>
            <a
              href="https://wa.me/919325392211"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="https://www.linkedin.com/in/santosh-singh-8450b521/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>© {year} Adv. Santosh Singh. All rights reserved.</span>
          <span className="md:max-w-md md:text-right">
            This website is for informational purposes only and does not constitute legal advice.
          </span>
        </div>
      </div>
    </footer>
  );
}
