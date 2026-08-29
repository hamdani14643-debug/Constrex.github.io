import { company } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["GeneralContractor", "ArchitecturalService", "HomeAndConstructionBusiness"],
        "@id": `${company.siteUrl}/#organization`,
        name: company.legalName,
        alternateName: company.brand,
        description: company.proposition,
        url: company.siteUrl,
        telephone: company.phone,
        email: company.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${company.address.line1}, ${company.address.line2}`,
          addressLocality: company.address.city,
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: company.geo.lat,
          longitude: company.geo.lng,
        },
        areaServed: [
          { "@type": "City", name: "Islamabad" },
          { "@type": "City", name: "Rawalpindi" },
          { "@type": "City", name: "Lahore" },
          { "@type": "Country", name: "Pakistan" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        knowsAbout: [
          "Luxury construction Pakistan",
          "Gray structure construction",
          "Turnkey construction",
          "Architecture and structural engineering",
          "Interior design",
          "MEP engineering",
          "BOQ preparation and cost estimation",
          "Landscape design",
        ],
        sameAs: [company.social.linkedin, company.social.instagram, company.social.facebook],
      }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${company.siteUrl}${item.path}`,
        })),
      }}
    />
  );
}

export function FaqSchema({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        serviceType: name,
        url: `${company.siteUrl}${path}`,
        provider: { "@id": `${company.siteUrl}/#organization` },
        areaServed: { "@type": "Country", name: "Pakistan" },
      }}
    />
  );
}

export function ArticleSchema({
  title,
  description,
  path,
  author,
  date,
}: {
  title: string;
  description: string;
  path: string;
  author: string;
  date: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        author: { "@type": "Organization", name: author },
        publisher: { "@type": "Organization", name: company.legalName },
        datePublished: date,
        mainEntityOfPage: `${company.siteUrl}${path}`,
      }}
    />
  );
}

export function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: company.legalName,
        url: company.siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${company.siteUrl}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      }}
    />
  );
}
