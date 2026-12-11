import Image from "next/image";
import { HeroUtilityBar } from "@/components/hero-utility-bar";

export function VisitHero() {
  return (
    <section>
      <div className="relative isolate h-[clamp(320px,46vw,520px)] overflow-hidden bg-[#123]">
        <Image
          src="/photos/image_cd3dd8fb.jpg"
          alt="Three friends taking a selfie on a rooftop above the Nairobi skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_38%]"
        />

        <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 pl-3 sm:gap-4 sm:pl-5 md:pl-6">
            <a href="#welcome" className="shrink-0" aria-label="Nairobi City County">
              <Image
                src="/photos/logos/Nairobi City County Logo.png"
                alt="Nairobi City County"
                width={323}
                height={383}
                priority
                className="h-11 w-auto sm:h-14 md:h-[3.75rem]"
              />
            </a>
            <a
              href="#trip-planning"
              className="text-[10px] font-medium tracking-[0.22em] text-white sm:text-[11px]"
            >
              PLAN YOUR TRIP
            </a>
          </div>
          <HeroUtilityBar />
        </header>

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
          <h1 className="sr-only">Visit Nairobi</h1>
          <Image
            src="/photos/logos/Nairobi Logo_White.png"
            alt=""
            width={1698}
            height={570}
            priority
            className="h-auto w-[min(88vw,42rem)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]"
          />
        </div>

        <a
          href="#welcome"
          className="absolute bottom-7 left-4 z-10 inline-flex items-center gap-3 text-[10px] font-medium tracking-[0.26em] text-white sm:bottom-9 sm:left-8 sm:text-[11px]"
        >
          LET&apos;S GO
          <span className="h-px w-14 bg-white sm:w-20" />
        </a>
      </div>

      <div
        id="welcome"
        className="relative overflow-hidden bg-[#0B1E4A] text-white"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-32deg, transparent 0 16px, rgba(255,255,255,0.035) 16px 17px)",
          }}
        />

        <div className="relative mx-auto max-w-[1200px] px-6 py-16 sm:px-10 sm:py-20 lg:py-24">
          <div className="max-w-[34rem] lg:ml-[12%]">
            <h2 className="font-display text-[clamp(2.05rem,4.2vw,3.25rem)] leading-[0.92] tracking-tight">
              WELCOME TO
              <br />
              NAIROBI
            </h2>

            <div id="experiences" className="relative mt-10 pl-7 sm:mt-12 sm:pl-8">
              <span className="absolute top-0 bottom-0 left-0 w-px bg-white" />
              <h3 className="text-base font-bold sm:text-lg">Discover Nairobi Experiences</h3>
              <p className="mt-3 max-w-[32rem] text-[13px] leading-6 text-white/85 sm:text-[14px] sm:leading-7">
                When in Nairobi, do as Nairobians do. Find your vibe here with us, your
                official concierge to the greater Nairobi region, spanning vibrant
                neighborhoods from Westlands and Kilimani to Karen and the CBD. Let the
                city&apos;s electric energy, year-round festivals, rising dining, Afrobeats
                and Amapiano scene, contemporary art and rich heritage feed your
                bucket-list FOMO—plan your visit and discover how the Green City in the
                Sun moves.
              </p>
            </div>

            <a
              href="#experiences"
              className="mt-8 inline-flex items-center gap-4 pl-7 text-[11px] font-semibold tracking-[0.2em] sm:mt-10 sm:pl-8 sm:text-xs"
            >
              START EXPLORING
              <ArrowRule />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRule() {
  return (
    <svg viewBox="0 0 88 12" className="h-3 w-20 sm:w-24" fill="none" aria-hidden>
      <path d="M0 6h78" stroke="currentColor" strokeWidth="1.25" />
      <path d="M72 1.4 84 6 72 10.6" stroke="currentColor" strokeWidth="1.25" fill="none" />
    </svg>
  );
}
