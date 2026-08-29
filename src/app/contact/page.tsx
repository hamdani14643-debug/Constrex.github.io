import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import { LeadForm, FormPanel } from "@/components/forms";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact CONSTREX — Construction Company in Gulberg Greens, Islamabad",
  description:
    `Contact CONSTREX (Pvt.) Ltd, Main Boulevard, Gulberg Greens, Islamabad. Telephone ${company.phone}. Email ${company.email}. We respond to written enquiries within one business day.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: Phone, label: "Telephone", value: company.phone, href: `tel:${company.phoneDial}`, note: "Monday to Saturday, 09:00 – 19:00 PKT" },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}`, note: company.emailNote },
  { icon: MapPin, label: "Office", value: company.addressFull, href: `https://maps.google.com/?q=${encodeURIComponent(company.addressFull)}`, note: "Visits by appointment" },
  { icon: Clock, label: "WhatsApp", value: "Message us", href: `https://wa.me/${company.whatsapp}`, note: "Site photographs and drawings welcome" },
];

const beforeYouWrite = [
  "Plot location and size, and whether it is already purchased",
  "Intended covered area and number of levels, including any basement",
  "Whether architectural and structural drawings already exist",
  "The specification band you are aiming for — standard, premium, luxury or signature",
  "Your budget band and whether it includes external works and FF&E",
  "Your target start date and, if relevant, a required completion date",
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      <PageHero
        eyebrow="Contact"
        title={"Begin with\na conversation."}
        lead="Tell us about the plot, the programme and the ambition. We will tell you what it should cost, how long it should take, and whether we are the right firm."
        image="/media/engineers.jpg"
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Contact" }]} />

        <div className="grid gap-px bg-[rgb(var(--line)/0.12)] sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex h-full flex-col gap-4 bg-[rgb(var(--bone))] p-7 transition-colors duration-500 hover:bg-[rgb(var(--paper))]"
            >
              <c.icon className="h-5 w-5 text-[rgb(var(--bronze))]" strokeWidth={1.4} />
              <p className="eyebrow">{c.label}</p>
              <p className="pretty text-[1rem] leading-snug transition-colors duration-500 group-hover:text-[rgb(var(--bronze))]">
                {c.value}
              </p>
              <p className="mt-auto text-[0.78rem] leading-relaxed text-[rgb(var(--ink)/0.48)]">{c.note}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHead eyebrow="Enquiry" title="Send us the brief." lead="The more you tell us, the more useful our first reply will be." />
            <div>
              <p className="eyebrow mb-4">Useful to include</p>
              <ul className="space-y-3">
                {beforeYouWrite.map((x) => (
                  <li key={x} className="flex items-baseline gap-3 text-[0.9rem] leading-relaxed text-[rgb(var(--ink)/0.64)]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[rgb(var(--bronze))]" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[rgb(var(--line)/0.14)] pt-6">
              <p className="eyebrow mb-3">Response commitment</p>
              <p className="pretty text-[0.92rem] leading-relaxed text-[rgb(var(--ink)/0.62)]">
                Written enquiries are answered within one business day. If your enquiry is urgent, telephone the office
                during working hours. Every enquiry receives a written reference number.
              </p>
            </div>
          </div>
          <FormPanel
            title="Project enquiry"
            lead="This form records your enquiry in our system and issues a reference number. Nothing is shared with third parties."
          >
            <LeadForm />
          </FormPanel>
        </div>
      </Section>

      <Section border={false}>
        <div className="relative overflow-hidden border border-[rgb(var(--line)/0.14)]">
          <iframe
            title="CONSTREX office location, Gulberg Greens, Islamabad"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.02%2C33.66%2C73.09%2C33.72&layer=mapnik&marker=33.6844%2C73.0479"
            className="h-[420px] w-full grayscale-[0.55] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgb(var(--bone))] to-transparent p-6">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[rgb(var(--ink)/0.7)]">
              {company.addressFull}
            </p>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Prefer to model it first?"
        lead="Use the AI Cost Estimator to produce an indicative budget before you speak to anyone. It takes ninety seconds."
        primary={{ href: "/tools/estimator", label: "Open the estimator" }}
        secondary={{ href: "/boq", label: "Request a BOQ" }}
      />
    </>
  );
}
