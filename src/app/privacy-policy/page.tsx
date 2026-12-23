import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What information the Union County Community Arts Council website collects, how it is used, and your choices.",
};

const sections = [
  {
    title: "Summary",
    body: [
      "You can browse this website without creating an account or giving us your name. We count page visits with privacy-focused analytics, and we collect personal details only when you choose to give them to us, for example by signing up to volunteer, registering for a class, donating, or submitting artwork.",
    ],
  },
  {
    title: "Information Collected Automatically",
    body: [
      "Analytics: we use Umami to count visits. It records the pages viewed, the referring website, browser, operating system, device type, screen size, language, and approximate location (such as country or region). It does not use cookies and does not build a profile of you across other websites.",
      "Server logs: like most websites, our hosting provider records technical information such as IP address, browser type, the page requested, and the time of the request, to run and protect the site.",
    ],
  },
  {
    title: "Information You Give Us",
    body: [
      "Volunteer shift sign-ups: your name, email address, and the shift you chose. These are stored in a Google Sheets spreadsheet used by our staff, and Google sends you a confirmation email with a link to cancel. Our volunteer coordinator receives a copy.",
      "Volunteer interest and call-for-entry forms: these are Google Forms. We receive whatever the form asks for, which may include contact details, information about your work, and files or images you attach.",
      "Donations, memberships, class registrations, grant gifts, and entry fees: these are handled by Zeffy and, for some gifts, other payment platforms. You enter payment details on their pages, not on this website. They share with us the information needed to record your gift or registration.",
      "Phone calls, email, and social media: we receive what you choose to send us.",
    ],
  },
  {
    title: "How We Use It",
    body: [
      "We use this information to run our programs, respond to you, process gifts and registrations, keep required records, and keep the website working. We do not sell or rent personal information, and we do not use it for targeted advertising.",
    ],
  },
  {
    title: "Cookies and Third-Party Content",
    body: [
      "This website does not set its own cookies or use browser storage to track you, so it does not show a cookie banner. Embedded videos from Google Drive or YouTube load only when you press play, and Google may then set cookies.",
      "Some pages include content from other companies, including Google Maps and a PDF viewer library loaded from unpkg.com. Images and files are delivered by Sanity, our content management provider. These companies receive technical information such as your IP address when the content loads, and may handle it under their own privacy policies.",
      "Links to Zeffy, Google Forms, Facebook, Instagram, and other websites take you to services with their own privacy policies.",
    ],
  },
  {
    title: "How Long We Keep It and How It Is Shared",
    body: [
      "We keep personal information only as long as we need it for the purpose it was given, or as required for legal, tax, and grant records. It is shared only with the service providers that help us operate, when the law requires it, or to protect the organization and the public.",
    ],
  },
  {
    title: "Your Choices",
    body: [
      "You may ask us what information we hold about you, ask us to correct or delete it, or ask us to remove your name, image, or artwork from this website. Some records, such as donation records, must be kept by law.",
    ],
  },
  {
    title: "Children",
    body: [
      "This website is not directed to children under 13, and we do not knowingly collect personal information from them online. If you believe a child has sent us personal information, contact us and we will delete it.",
    ],
  },
  {
    title: "Changes to This Policy",
    body: [
      "We will post any changes on this page and update the date above.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-24">
      <SectionReveal className="section-pad py-16">
        <div className="mx-auto max-w-[1500px]">
          <p className="text-[0.75rem] uppercase tracking-[0.22em] text-navy">
            Website Privacy
          </p>
          <h1 className="editorial-title mt-3 text-5xl leading-[0.93] md:text-7xl lg:text-[5.5rem]">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-parchment/70">
            This policy explains what the Union County Community Arts Council collects through this
            website, how we use it, and your choices.
          </p>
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
              Union County Community Arts Council, PO Box 576, Monroe, NC 28111. Email{" "}
              <a href="mailto:info@unionarts.org" className="text-navy underline underline-offset-4">
                info@unionarts.org
              </a>{" "}
              or call{" "}
              <a href="tel:+17042832784" className="text-navy underline underline-offset-4">
                (704) 283-2784
              </a>
              .
            </p>
          </section>

          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex border border-parchment/20 px-4 py-3 text-xs uppercase tracking-[0.16em] text-parchment/80 transition hover:border-navy hover:text-navy"
            >
              Back to Home
            </Link>
          </div>
        </article>
      </SectionReveal>
    </div>
  );
}
