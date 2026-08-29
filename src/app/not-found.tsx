import Link from "next/link";
import { nav } from "@/lib/site";
import { Cta } from "@/components/ui";
import { PageHero, Section } from "@/components/blocks";
import { SectionHead } from "@/components/ui";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Error 404"
        title={"This page does\nnot exist."}
        lead="The drawing set is incomplete. Nothing was built here. Use the index below, or return to the beginning."
      />
      <Section border={false} className="pt-4">
        <SectionHead eyebrow="Index" title="Where would you like to go?" />
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {nav.map((group) => (
            <div key={group.label}>
              <p className="eyebrow mb-5">{group.label}</p>
              <ul className="flex flex-col gap-3">
                {group.children?.slice(0, 5).map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className="link-underline w-fit text-[0.92rem] text-[rgb(var(--ink)/0.65)] transition-colors hover:text-[rgb(var(--ink))]"
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-4">
          <Cta href="/">Return home</Cta>
          <Cta href="/site-map" variant="outline">
            Full site map
          </Cta>
        </div>
      </Section>
    </>
  );
}
