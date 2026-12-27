"use client";

import Image from "next/image";
import { SectionReveal } from "@/components/SectionReveal";

const govRow = [
  { name: "Union County",                 file: "union-county.png", href: "https://www.unioncountync.gov/", imgClass: "mix-blend-multiply" },
  { name: "Union County Public Schools",  file: "ucps-logo.png",    href: "https://www.ucps.k12.nc.us/",     imgClass: "" },
  { name: "City of Monroe",               file: "city-of-monroe.jpg", href: "https://www.monroenc.org/",     imgClass: "mix-blend-multiply" },
];

const businessRow = [
  { name: "Union Power Cooperative", file: "union-power.png",      href: "https://union-power.com/",         imgClass: "mix-blend-multiply" },
  { name: "Duke Energy",             file: "duke-energy.png",      href: "https://www.duke-energy.com/home", imgClass: "mix-blend-multiply" },
  { name: "Atrium Health",           file: "atrium-health.png",    href: "https://atriumhealth.org/",        imgClass: "mix-blend-multiply" },
  { name: "Huntington Bank",         file: "huntington-bank.png",  href: "https://www.huntington.com/",      imgClass: "mix-blend-multiply" },
  { name: "Hinson Electric",         file: "hinson-electric.webp", href: "https://hinsonelectricinc.com/",   imgClass: "contrast-[1.6] brightness-[0.65]" },
];

const localRow = [
  { name: "South Piedmont Community College", file: "south-piedmont-cc.png", href: "https://www.spcc.edu/",           imgClass: "" },
  { name: "Helms Heating & Air",              file: "helms.jpg",             href: "https://www.helmsheating.com/",   imgClass: "mix-blend-multiply" },
  { name: "Lawrence Associates",              file: "lawrence.png",          href: "http://lawrencesurveying.com/",   imgClass: "invert" },
  { name: "Wingate University",               file: "wingate.png",           href: "https://www.wingate.edu/",        imgClass: "mix-blend-multiply" },
  { name: "Sell Ethics Marketing Group",      file: "sell-ethics.png",       href: "https://www.sellethics.com/",     imgClass: "mix-blend-multiply" },
];

const partnerRow = [
  { name: "Waxhaw Arts Council", file: "waxhaw-arts-council.webp", href: "https://waxhawartscouncil.org/", imgClass: "mix-blend-multiply" },
];

// Individual & family donors, in order of contribution level (not alphabetical).
const individualDonors = [
  "Ben & Carol Williams",
  "Tony Wright",
  "Mike Baucom",
  "Paul D'Amico",
  "Wesley Faulk",
  "Billy Norwood",
  "Marc Gustafson",
  "Tracy Price",
  "Robert Forquer",
  "Denise White",
  "George Howard",
  "Horner Family",
  "Monroe Civitan Club",
  "Mike Lee",
  "Robald Brown",
  "John Faulk",
  "Margaret Pigg",
  "David Rogers",
  "Candice Sturdivant",
  "Zandi Watts",
  "Caroline Hoefferle",
];

function LogoRow({
  logos,
  tileClass,
  imgWidth,
  imgHeight,
}: {
  logos: { name: string; file: string; href: string; imgClass: string }[];
  tileClass: string;
  imgWidth: number;
  imgHeight: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
      {logos.map(({ name, file, href, imgClass }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noreferrer"
          title={name}
          className={`flex items-center justify-center transition duration-200 hover:opacity-70 ${tileClass}`}
        >
          <Image
            src={`/sponsors/${file}`}
            alt={name}
            width={imgWidth}
            height={imgHeight}
            className={`h-full w-full object-contain ${imgClass}`}
            unoptimized={file.endsWith(".webp")}
          />
        </a>
      ))}
    </div>
  );
}

export default function SponsorsStrip() {
  return (
    <SectionReveal className="bg-white section-pad py-14">
      <div className="mx-auto max-w-[1500px] space-y-8">
        <p className="text-center text-[0.75rem] uppercase tracking-[0.22em] text-parchment/60">
          Supported By
        </p>
        <div className="flex flex-col items-center gap-3">
          <a
            href="https://www.ncarts.org/"
            target="_blank"
            rel="noreferrer"
            title="North Carolina Arts Council"
            className="flex h-40 w-64 items-center justify-center transition duration-200 hover:opacity-75"
          >
            <Image
              src="/sponsors/nc-arts-council.png"
              alt="North Carolina Arts Council"
              width={504}
              height={352}
              className="h-full w-full object-contain"
            />
          </a>
          <p className="max-w-xs text-center text-xs leading-relaxed text-parchment/60">
            Supported by the North Carolina Arts Council, a division of the Department of Natural &amp; Cultural Resources.
          </p>
        </div>
        <LogoRow logos={govRow} tileClass="h-20 w-44" imgWidth={220} imgHeight={80} />
        <LogoRow logos={businessRow} tileClass="h-14 w-32" imgWidth={160} imgHeight={64} />
        <LogoRow logos={localRow} tileClass="h-14 w-32" imgWidth={160} imgHeight={64} />
        <LogoRow logos={partnerRow} tileClass="h-28 w-28" imgWidth={112} imgHeight={112} />

        <div className="mx-auto max-w-2xl border-t border-parchment/15 pt-10">
          <p className="mb-6 text-center text-[0.75rem] uppercase tracking-[0.22em] text-parchment/60">
            With Gratitude to Our Individual &amp; Family Donors
          </p>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-center text-sm text-parchment/80 sm:grid-cols-2 md:grid-cols-3">
            {individualDonors.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </SectionReveal>
  );
}
