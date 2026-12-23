import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="theme-band border-t border-parchment/20 py-16 text-parchment">
      <div className="section-pad mx-auto grid max-w-[1500px] gap-10 md:grid-cols-3">
        <div>
          <Image src="/uccac-wordmark.png" alt="UCCAC" width={700} height={332} className="mb-3 h-9 w-auto" />
          <p className="max-w-xs text-sm text-parchment/75">
            Union County Community Arts Council champions creative expression through education, exhibitions, and community projects.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="https://www.facebook.com/profile.php?id=61574355290119"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex items-center gap-2 border border-parchment/30 px-3 py-2 text-xs uppercase tracking-[0.14em] transition hover:border-navy hover:text-navy"
            >
              <Facebook size={14} /> Facebook
            </a>
            <a
              href="https://www.instagram.com/unioncountycommunityarts/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-2 border border-parchment/30 px-3 py-2 text-xs uppercase tracking-[0.14em] transition hover:border-navy hover:text-navy"
            >
              <Instagram size={14} /> Instagram
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-parchment/70">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link href="/" className="text-parchment/80 transition hover:text-parchment">Home</Link>
            <Link href="/classes" className="text-parchment/80 transition hover:text-parchment">Classes</Link>
            <Link href="/grants" className="text-parchment/80 transition hover:text-parchment">Grants</Link>
            <Link href="/artists" className="text-parchment/80 transition hover:text-parchment">Artists</Link>
            <Link href="/exhibitions" className="text-parchment/80 transition hover:text-parchment">Exhibitions</Link>
            <Link href="/support" className="text-parchment/80 transition hover:text-parchment">Support</Link>
            <Link href="/contact" className="text-parchment/80 transition hover:text-parchment">Contact</Link>
            <Link href="/privacy-policy" className="text-parchment/80 transition hover:text-parchment">Privacy Policy</Link>
            <Link href="/terms" className="text-parchment/80 transition hover:text-parchment">Terms of Service</Link>
            <Link href="/accessibility" className="text-parchment/80 transition hover:text-parchment">Accessibility</Link>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-parchment/70">Contact</p>
          <div className="mt-3 space-y-2 text-sm text-parchment/85">
            <div>
              <p>300 N Hayne St, Monroe, NC 28112</p>
              <p>PO Box 576, Monroe, NC 28111</p>
            </div>
            <p><a href="tel:+17042832784" className="underline underline-offset-2">(704) 283-2784</a></p>
            <p><a href="mailto:info@unionarts.org" className="underline underline-offset-2">info@unionarts.org</a></p>
            <p>Tue–Thu, Sat: 10:00 AM – 4:00 PM</p>
            <p>Fri: 10:00 AM – 6:00 PM</p>
            <p>Sun–Mon: Closed</p>
          </div>
        </div>
      </div>
      <div className="section-pad mx-auto mt-12 max-w-[1500px] border-t border-parchment/20 pt-8">
        <div className="mb-6 flex justify-center">
          <Image
            src="/sponsors/uccac-logo.png"
            alt="Union County Community Arts Council"
            width={700}
            height={554}
            className="h-28 w-auto"
          />
        </div>
        <div className="text-center">
          <p className="text-xs text-parchment/60">Union County Community Arts Council is a 501(c)(3) nonprofit organization.</p>
          <p className="mt-1 text-xs text-parchment/60">&copy; {new Date().getFullYear()} Union County Community Arts Council. All rights reserved.</p>
          <p className="mt-3 text-[0.75rem] text-parchment/60">
            Built &amp; maintained by{" "}
            <a
              href="https://ellislocal.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 transition hover:text-parchment/60"
            >
              Ellis Local
            </a>{" "}
            &middot; Hosted by{" "}
            <a
              href="https://dave-enterprise.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 transition hover:text-parchment/60"
            >
              Dave Enterprise
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
