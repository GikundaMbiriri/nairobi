import Image from "next/image";

const primaryLinks = [
  { label: "PLAN YOUR VISIT", href: "#trip-planning" },
  { label: "THINGS TO DO", href: "#weekend" },
  { label: "EXPLORE", href: "#explore-local" },
  { label: "EVENTS", href: "#upcoming-events" },
  { label: "DESTINATIONS", href: "#destinations" },
  { label: "FOOD & DRINK", href: "#dining" },
  { label: "WHERE TO STAY", href: "#trip-planning" },
  { label: "NAIROBI EXPERIENCES", href: "#experiences" },
];

const secondaryLinks = [
  { label: "MEETINGS & CONVENTIONS PARTNERSHIP", href: "/partnerships" },
  { label: "WHO WE ARE", href: "#welcome" },
  { label: "EXPLORE OUR PRESS & MEDIA RESOURCES", href: "#whats-happening" },
  { label: "BORN BOLD: VISIT NAIROBI x AFCON", href: "#afcon" },
  { label: "NAIROBI SWAG SHOP", href: "#shopping" },
  { label: "GROUP TRAVEL", href: "#plan-meeting" },
];

export function SiteFooter() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-[max(1rem,5vw)] py-14 sm:gap-14 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.85fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
        <a href="#welcome" className="inline-block self-start" aria-label="Visit Nairobi home">
          <Image
            src="/photos/logos/Nairobi Logo_White.png"
            alt="Visit Nairobi"
            width={280}
            height={120}
            className="h-auto w-[9.5rem] sm:w-[11rem]"
            priority
          />
        </a>

        <nav aria-label="Primary" className="flex flex-col gap-2.5 sm:gap-3">
          {primaryLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] font-semibold tracking-[0.04em] transition hover:text-white/70 sm:text-[13px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <nav aria-label="More" className="flex flex-col gap-3 sm:gap-3.5">
          {secondaryLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="max-w-[22ch] text-[11px] font-medium uppercase leading-snug tracking-[0.04em] text-white/90 transition hover:text-white sm:text-[12px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div>
          <p className="text-[12px] font-extrabold tracking-[0.08em] sm:text-[13px]">
            EMAIL NEWSLETTER
          </p>
          <form className="mt-4 flex max-w-[20rem] items-stretch" action="#">
            <label htmlFor="footer-email" className="sr-only">
              Email Address
            </label>
            <input
              id="footer-email"
              name="email"
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              className="min-w-0 flex-1 border-0 bg-white px-3 py-2.5 text-sm text-black outline-none placeholder:text-black/45"
            />
            <button
              type="submit"
              aria-label="Subscribe to newsletter"
              className="grid w-11 shrink-0 place-items-center bg-[#E23A32] text-white transition hover:brightness-110"
            >
              <SubmitArrow />
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

function SubmitArrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M5 12h12M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
