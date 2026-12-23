import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for using the Union County Community Arts Council website, including artwork rights, registrations, gifts, and volunteer sign-ups.",
};

const sections = [
  {
    title: "Using This Website",
    body: [
      "These terms apply when you use unionarts.org, which is run by the Union County Community Arts Council (UCCAC), a nonprofit in Monroe, North Carolina. By using the site, you agree to them. If you do not agree, please do not use the site.",
      "Please do not misuse the site: do not try to break into it or disrupt it, collect other people's information from it, or submit false information or sign up in someone else's name.",
    ],
  },
  {
    title: "Artwork, Photos, and Content",
    body: [
      "Artwork shown on this site belongs to the artist who made it or to its other rights holder. Text, logos, photos, and other content belong to UCCAC or are used with permission. Sponsor and partner logos belong to their owners.",
      "You may view and share links to our pages. Please do not copy, sell, or reuse artwork, images, or other content without permission from the owner. Grant recipients may use the logo files we provide for that purpose.",
      "If you believe something on this site uses your work, name, or likeness without permission, contact us and we will review it promptly.",
    ],
  },
  {
    title: "Classes, Memberships, Gifts, and Entry Fees",
    body: [
      "Class registrations, memberships, donations, and entry fees are processed by Zeffy or another payment provider, whose own terms and privacy policy also apply.",
      "Classes and memberships are also covered by our Registration Policies, including withdrawal and refund rules. Calls for entry have their own rules, published with each call.",
    ],
  },
  {
    title: "Volunteer Sign-Ups",
    body: [
      "Signing up reserves a volunteer spot. If your plans change, please use the cancel link in your confirmation email or contact us. UCCAC may change or cancel a shift, or decline a sign-up.",
    ],
  },
  {
    title: "Links and Outside Services",
    body: [
      "We link to and embed services run by others, such as maps, videos, forms, and payment pages. We do not control them and are not responsible for their content or practices.",
    ],
  },
  {
    title: "No Guarantees",
    body: [
      "We try to keep dates, prices, and other details accurate, but they can change and mistakes can happen. Please contact us to confirm anything important. The site is provided as is, without warranties.",
      "To the fullest extent the law allows, UCCAC is not liable for indirect or consequential losses arising from use of this website. Nothing in these terms limits rights or responsibilities that cannot be limited by law.",
    ],
  },
  {
    title: "Governing Law and Changes",
    body: [
      "North Carolina law governs these terms. We may update them, and will post changes on this page with a new date.",
    ],
  },
];

const linkClass = "text-navy underline underline-offset-4 transition hover:text-parchment";

export default function TermsPage() {
  return (
    <div className="pb-24">
      <SectionReveal className="section-pad py-16">
        <div className="mx-auto max-w-[1500px]">
          <p className="text-[0.75rem] uppercase tracking-[0.22em] text-navy">Website Terms</p>
          <h1 className="editorial-title mt-3 text-5xl leading-[0.93] md:text-7xl lg:text-[5.5rem]">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-parchment/60">Last updated December 23, 2026</p>
          <div className="mt-8 h-px w-full bg-gradient-to-r from-navy/60 via-navy/20 to-transparent" />
        </div>
      </SectionReveal>

      <SectionReveal className="section-pad">
        <article className="mx-auto max-w-4xl space-y-9 text-parchment/78">
          {sections.map((section) => (
            <section key={section.title} className="border border-parchment/15 bg-parchment/[0.045] p-7">
              <h2 className="display text-3xl text-parchment">{section.title}</h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed md:text-base">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">Contact Us</h2>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              Email{" "}
              <a href="mailto:info@unionarts.org" className={linkClass}>info@unionarts.org</a>{" "}
              or call{" "}
              <a href="tel:+17042832784" className={linkClass}>(704) 283-2784</a>. See also our{" "}
              <Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link>,{" "}
              <Link href="/registration-policies" className={linkClass}>Registration Policies</Link>, and{" "}
              <Link href="/accessibility" className={linkClass}>Accessibility Statement</Link>.
            </p>
          </section>
        </article>
      </SectionReveal>
    </div>
  );
}
