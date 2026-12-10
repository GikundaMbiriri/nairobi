import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const iconButton =
  "grid h-10 w-10 place-items-center text-white transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:h-12 sm:w-12";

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

        <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between">
          <a
            href="#welcome"
            className="pl-4 text-[10px] font-medium tracking-[0.22em] text-white sm:pl-8 sm:text-[11px]"
          >
            PLAN YOUR TRIP
          </a>
          <div className="flex">
            <button type="button" className={`${iconButton} bg-black`} aria-label="Watch video">
              <PlayIcon />
            </button>
            <button type="button" className={`${iconButton} bg-[#2AD4E8]`} aria-label="Weather">
              <CloudIcon />
            </button>
            <button type="button" className={`${iconButton} bg-black`} aria-label="Trip guide">
              <GuideIcon />
            </button>
            <button type="button" className={`${iconButton} bg-[#071428]`} aria-label="Search">
              <SearchIcon />
            </button>
            <button type="button" className={`${iconButton} bg-[#E23A32]`} aria-label="Open menu">
              <MenuIcon />
            </button>
          </div>
        </header>

        <div className="absolute inset-0 z-10 flex items-center justify-center px-4 pointer-events-none">
          <div className={`${display.className} text-center text-white leading-none`}>
            <p className="text-[clamp(2.35rem,4.8vw,4.35rem)] tracking-[0.12em]">VISIT</p>
            <h1 className="-mt-1 text-[clamp(4.75rem,13.2vw,10.75rem)] tracking-[0.015em] sm:-mt-2">
              NAIROBI
            </h1>
          </div>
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
            <h2 className="text-[clamp(2.05rem,4.2vw,3.25rem)] font-bold leading-[0.92] tracking-tight">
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

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
      <path d="M8.2 5.4v13.2L19 12 8.2 5.4z" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M7.2 18.2h9.7a3.7 3.7 0 0 0 .5-7.4 5.2 5.2 0 0 0-10-1.6 3.4 3.4 0 0 0-.2 9z" />
    </svg>
  );
}

function GuideIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden
    >
      <rect x="6" y="3.5" width="12" height="17" rx="1.4" />
      <path d="M9 8.2h6M9 12h6M9 15.8h4" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M15 15.2 19.2 19.4" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
    </svg>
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
