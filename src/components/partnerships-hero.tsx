import Image from "next/image";
import { HeroUtilityBar } from "@/components/hero-utility-bar";

export function PartnershipsHero() {
  return (
    <section className="relative isolate h-[clamp(320px,46vw,520px)] overflow-hidden bg-[#123]">
      <Image
        src="/photos/image_cd3dd8fb.jpg"
        alt="Three friends taking a selfie on a rooftop above the Nairobi skyline"
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-[center_38%]"
      />

      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3">
        <a
          href="/#trip-planning"
          className="pl-4 text-[10px] font-medium tracking-[0.22em] text-white sm:pl-8 sm:text-[11px]"
        >
          PLAN YOUR TRIP
        </a>
        <HeroUtilityBar />
      </header>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
        <h1 className="sr-only">Visit Nairobi Partnerships</h1>
        <Image
          src="/photos/logos/Nairobi Logo_White.png"
          alt=""
          width={1698}
          height={570}
          priority
          className="h-auto w-[min(88vw,42rem)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]"
        />
      </div>

      <div className="absolute bottom-7 left-4 z-10 sm:bottom-9 sm:left-8">
        <p className="text-[10px] font-medium tracking-[0.2em] text-white sm:text-[11px]">
          CONNECT. COLLABORATE. GROW.
        </p>
        <a
          href="/partnerships/application"
          className="mt-2 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-white sm:mt-2.5 sm:text-xs"
        >
          BECOME A PARTNER
          <ArrowRule />
        </a>
      </div>
    </section>
  );
}

function ArrowRule() {
  return (
    <svg viewBox="0 0 88 12" className="h-3 w-16 sm:w-20" fill="none" aria-hidden>
      <path d="M0 6h78" stroke="currentColor" strokeWidth="1.25" />
      <path d="M72 1.4 84 6 72 10.6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
