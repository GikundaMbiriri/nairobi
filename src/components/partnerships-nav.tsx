"use client";

import { useRef } from "react";

const links = [
  { label: "PARTNERSHIP APPLICATION", href: "/partnerships/application" },
  { label: "NAIROBI CITY FESTIVAL", href: "#nairobi-city-festival" },
  { label: "PARTNER DIRECTORY", href: "#partner-directory" },
  { label: "PARTNER SERVICES", href: "#partner-services" },
  { label: "ADVERTISE WITH VISIT NAIROBI", href: "#advertise" },
  { label: "360 VIRTUAL TOURS", href: "#virtual-tours" },
  { label: "PARTNER PORTAL", href: "#partner-portal" },
] as const;

export function PartnershipsNav() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollNext = () => {
    scrollerRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Partnerships"
      className="relative flex items-stretch border-b border-black/10 bg-white text-black"
    >
      <div
        ref={scrollerRef}
        className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto px-4 py-3.5 [scrollbar-width:none] sm:gap-8 sm:px-6 sm:py-4 md:gap-10 md:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-display shrink-0 text-[12px] tracking-[0.04em] whitespace-nowrap transition hover:text-[#12AFB9] sm:text-[13px] md:text-[14px]"
          >
            {link.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={scrollNext}
        aria-label="Scroll partnership links"
        className="grid w-11 shrink-0 place-items-center bg-[#12AFB9] text-white transition hover:brightness-110 sm:w-12 md:w-14"
      >
        <Chevron />
      </button>
    </nav>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 20" className="h-4 w-3" fill="none" aria-hidden>
      <path
        d="M2 2 10 10 2 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
