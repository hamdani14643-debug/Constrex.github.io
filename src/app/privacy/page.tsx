import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { BreadcrumbSchema } from "@/components/schema";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | CONSTREX (Pvt.) Ltd",
  description:
    "How CONSTREX (Pvt.) Ltd collects, uses, stores and protects information submitted through this website, including enquiries, estimates, applications and vendor registrations.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    h: "1. Who we are",
    b: [
      `${company.legalName} operates this website from ${company.addressFull}. You can contact us at ${company.phone} or ${company.email}. We act as the data controller for information submitted through this website.`,
    ],
  },
  {
    h: "2. What we collect",
    b: [
      "Enquiry information: your name, email address, telephone number, city, company, the service and sector you select, plot size, budget band and the message you write.",
      "Estimator information: the inputs you enter into the cost estimator, and — if you provide them — your name, email and telephone number so the estimate can be reviewed with you.",
      "BOQ requests, career applications, vendor registrations and tender submissions: the fields presented on those forms, which include professional and company details.",
      "Newsletter: your email address and, optionally, your area of interest.",
      "Technical information: anonymised page analytics, and the questions you ask the CONSTREX advisor so that we can improve the answers it gives.",
    ],
  },
  {
    h: "3. Why we collect it",
    b: [
      "To respond to your enquiry, prepare an estimate or quotation, process an application or registration, or send you the technical briefing you requested.",
      "To maintain a record of our correspondence with you, which is necessary for the performance of a contract or for our legitimate interest in operating a professional construction practice.",
      "To improve the content and accuracy of this website.",
    ],
  },
  {
    h: "4. What we do not do",
    b: [
      "We do not sell your information.",
      "We do not share your information with third parties for their marketing purposes.",
      "We do not use your project information for publicity without your written consent. We do not publish client names, photographs of private residences or project values without permission.",
      "We do not make automated decisions that produce legal effects concerning you.",
    ],
  },
  {
    h: "5. Sharing",
    b: [
      "Information is shared only where necessary: with a subcontractor or supplier where your project requires it, with a development authority where approvals require it, with our professional advisers, or where we are legally required to disclose it.",
      "This website is hosted on infrastructure that may process data outside Pakistan. Where that occurs, we rely on the provider's contractual commitments regarding security and data processing.",
    ],
  },
  {
    h: "6. Retention",
    b: [
      "Enquiry and quotation records are retained for as long as necessary to serve you and for the period required by tax, audit and limitation law in Pakistan. Newsletter subscriptions are retained until you unsubscribe.",
      "You may ask us to delete your enquiry records at any time, subject to our legal retention obligations.",
    ],
  },
  {
    h: "7. Your rights",
    b: [
      `You may request access to the information we hold about you, ask for it to be corrected, object to its processing, or request deletion. Write to ${company.email} and we will respond within thirty days.`,
      "You may unsubscribe from the technical briefing at any time using the link in any email.",
    ],
  },
  {
    h: "8. Cookies",
    b: [
      "This website uses only functional storage: your light or dark theme preference, a session marker for the introductory animation, and form state. We do not use third-party advertising cookies.",
      "Analytics, where enabled, are aggregated and do not identify you individually.",
    ],
  },
  {
    h: "9. Security",
    b: [
      "Form submissions are transmitted over encrypted connections and stored in an access-controlled database. Access is limited to personnel who need it in order to respond to you.",
      "No system is perfectly secure. If a breach affecting your information occurs, we will notify you and the relevant authority as required by law.",
    ],
  },
  {
    h: "10. Changes",
    b: [
      "This policy may be updated. Material changes will be reflected in the version noted below. Continued use of the website after a change constitutes acceptance of the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Privacy Policy", path: "/privacy" }]} />
      <PageHero
        eyebrow="Legal"
        title={"Privacy\npolicy."}
        lead="Plain language, no dark patterns. What we collect, why we collect it, what we will never do with it, and how to make us delete it."
      />

      <Section border={false} className="pt-4">
        <Breadcrumbs trail={[{ name: "Privacy Policy" }]} />
        <SectionHead eyebrow="Version" title="Effective date: on publication." />

        <div className="mt-14 max-w-3xl">
          {sections.map((s) => (
            <div key={s.h} className="border-t border-[rgb(var(--line)/0.12)] py-8">
              <h2 className="text-[1.3rem]">{s.h}</h2>
              {s.b.map((p, i) => (
                <p key={i} className="pretty mt-4 text-[0.98rem] leading-[1.75] text-[rgb(var(--ink)/0.68)]">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Questions about your data?"
        lead={`Write to ${company.email} and we will answer specifically rather than generically.`}
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/terms", label: "Terms of engagement" }}
      />
    </>
  );
}
