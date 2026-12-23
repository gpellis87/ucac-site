import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Union County Community Arts Council's accessibility statement — the standard we target, what we've done, how we test, and how to report a barrier.",
};

const spaceFeatures = [
  "Full Mobility Access: All of our public areas, restrooms, studios, galleries, and classrooms are fully accessible.",
  "Ramp Access: A ramp provides smooth navigation and easy entry to our spaces and facilities.",
  "Service Animals: Fully trained service animals are always welcome in our building.",
  "Wayfinding signage uses large fonts, high contrast, and a flat finish for persons with low vision.",
  "Gallery catalogs are printed in 18 point font in black on white background for visibility.",
];

const measures = [
  "Full keyboard navigation, including a “skip to main content” link and a visible focus indicator on every interactive element.",
  "Proper heading structure and landmark regions, so screen reader users can navigate the page by section rather than reading it top to bottom.",
  "Text alternatives on meaningful images; purely decorative images are marked so screen readers skip them instead of announcing redundant text.",
  "Text and background color combinations that meet WCAG's minimum contrast requirements.",
  "Forms with labels properly associated to their fields, and error messages that are announced to assistive technology, not just shown visually.",
  "Support for your browser or operating system's text-resizing and reduced-motion settings.",
  "A pause control on automatically scrolling content.",
];

const limitations = [
  "Some videos on this site do not yet have captions, transcripts, or audio description. Contact us and we will provide the information another way.",
  "Artwork images are identified by title or artist, but most do not yet have a description of what the artwork looks like. We are happy to describe any work on request.",
  "Some content is embedded from or powered by third-party services — Google Maps, event registration and donation forms hosted by Zeffy, a Google Form for general volunteer interest, and a Google Sheets-backed sign-up system for scheduled volunteer shifts — which we don't control and which may not fully meet the same standard.",
  "Some flyers and event materials are provided as PDFs. If you have trouble accessing one, contact us and we'll provide the information in another format.",
  "Exhibitions, events, classes, artist profiles, and other content are added and updated regularly by our staff. We aim for every new page to meet the same standard, and we welcome reports if something falls short.",
];

export default function AccessibilityPage() {
  return (
    <div className="pb-24">
      <SectionReveal className="section-pad py-16">
        <div className="mx-auto max-w-[1500px]">
          <p className="text-[0.75rem] uppercase tracking-[0.22em] text-navy">
            Website Accessibility
          </p>
          <h1 className="editorial-title mt-3 text-5xl leading-[0.93] md:text-7xl lg:text-[5.5rem]">
            Accessibility Statement
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-parchment/70">
            Union County Community Arts Council is committed to making this website usable by
            everyone, including people who use assistive technology such as screen readers,
            screen magnification, voice recognition software, or keyboard-only navigation.
          </p>
          <p className="mt-3 text-sm text-parchment/60">Last updated December 23, 2026</p>
          <div className="mt-8 h-px w-full bg-gradient-to-r from-navy/60 via-navy/20 to-transparent" />
        </div>
      </SectionReveal>

      <SectionReveal className="section-pad">
        <article className="mx-auto max-w-4xl space-y-9 text-parchment/78">
          <h2 className="display text-4xl text-parchment md:text-5xl">Know Before You Go</h2>

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">Accessibility at UCCAC</h2>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              We believe creativity is for everyone. We are dedicated to removing barriers and
              expanding access to the arts, ensuring that our entire community feels welcome.
            </p>
            <h3 className="mt-6 text-lg font-semibold text-parchment">Our Space</h3>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed md:text-base list-disc pl-5">
              {spaceFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-6 text-lg font-semibold text-parchment">Plan Your Visit</h3>
            <p className="mt-3 text-sm leading-relaxed md:text-base">
              Have a question or need to request a specific accommodation? We are here to help!
              Please reach out to us at{" "}
              <a href="tel:+17042832784" className="text-navy underline underline-offset-4 transition hover:text-parchment">
                (704) 283-2784
              </a>
              . See our{" "}
              <Link href="/contact" className="text-navy underline underline-offset-4 transition hover:text-parchment">
                hours, holiday closures, and parking information
              </Link>
              .
            </p>
          </section>

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">Our Standard</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed md:text-base">
              <p>
                We have worked to align this website with the Web Content Accessibility
                Guidelines (WCAG) 2.1, Level AA — the technical standard most commonly
                referenced under the Americans with Disabilities Act (ADA) for web accessibility.
              </p>
              <p>
                This is an ongoing goal rather than a one-time achievement: as pages are added or
                updated, we continue to review them against this standard.
              </p>
            </div>
          </section>

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">What We&apos;ve Done</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed md:text-base list-disc pl-5">
              {measures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">How We Test</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed md:text-base">
              <p>
                We test this site using axe-core, the accessibility engine behind tools like axe
                DevTools and Google Lighthouse, run against every page template on the site. We supplement that with manual review: navigating the
                site by keyboard only, checking focus order and visible focus states, and
                verifying screen-reader-relevant markup — headings, labels, roles, and live
                regions — by hand. We also test the site under narrow-screen (320px) and
                reduced-motion conditions.
              </p>
              <p>
                This testing is conducted internally as part of our website development process,
                not by a certified third-party accessibility auditor.
              </p>
            </div>
          </section>

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">Known Limitations</h2>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              No website can guarantee accessibility in every scenario, and we want to be upfront
              about a few things outside our full control:
            </p>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed md:text-base list-disc pl-5">
              {limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="border border-parchment/15 bg-parchment/[0.045] p-7">
            <h2 className="display text-3xl text-parchment">Report a Barrier</h2>
            <p className="mt-4 text-sm leading-relaxed md:text-base">
              If you encounter an accessibility barrier on this website, or need information in
              an alternative format, please contact us — we&apos;ll do our best to respond
              promptly and address it.
            </p>
            <div className="mt-4 space-y-1 text-sm leading-relaxed md:text-base">
              <p>
                <a href="mailto:info@unionarts.org" className="text-navy underline underline-offset-4 transition hover:text-parchment">
                  info@unionarts.org
                </a>
              </p>
              <p>
                <a href="tel:+17042832784" className="text-navy underline underline-offset-4 transition hover:text-parchment">
                  (704) 283-2784
                </a>
              </p>
            </div>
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
