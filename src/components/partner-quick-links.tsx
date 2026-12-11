import Image from "next/image";

const photoClip = "polygon(58% 0, 100% 0, 100% 100%, 46% 100%)";
const whiteStripe = "polygon(52% 0, 55% 0, 44.5% 100%, 41.5% 100%)";
const blackStripe = "polygon(55% 0, 58% 0, 47% 100%, 44.5% 100%)";

const links = [
  { label: "Make the Most of Your Membership", href: "#partnership-advantage" },
  { label: "Update Your Profile", href: "#partner-portal" },
  { label: "Register for Networking Events", href: "#partner-resources" },
  { label: "Sponsor Member Events", href: "/partnerships/application" },
  { label: "Advertise", href: "#advertise" },
] as const;

export function PartnerQuickLinks() {
  return (
    <section id="quick-links" className="relative z-0">
      <div className="relative isolate min-h-[380px] overflow-hidden bg-[#E23A32] text-white sm:min-h-[440px] md:min-h-[480px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-white"
          style={{ clipPath: whiteStripe }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-black"
          style={{ clipPath: blackStripe }}
        />
        <div
          className="absolute inset-0 shadow-[-18px_0_28px_rgba(0,0,0,0.35)]"
          style={{ clipPath: photoClip }}
        >
          <Image
            src="/photos/image_8fb03ac4.jpg"
            alt="Lion walking the savanna with the Nairobi skyline beyond"
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            quality={90}
            className="object-cover object-[55%_center]"
          />
        </div>

        <div className="relative z-10 flex min-h-[380px] w-full max-w-[19rem] flex-col justify-center px-5 py-8 sm:min-h-[440px] sm:max-w-[48%] sm:px-8 sm:py-10 md:min-h-[480px] md:px-12 md:py-12">
          <h2 className="font-slab text-[1.75rem] font-black leading-[0.95] tracking-tight sm:text-[2.1rem] md:text-[2.45rem]">
            Quick Links for Partners
          </h2>

          <div className="mt-6 flex gap-3 sm:mt-7">
            <span className="mt-0.5 flex shrink-0 gap-[3px]" aria-hidden>
              <span className="w-px self-stretch bg-white" />
              <span className="w-px self-stretch bg-white" />
            </span>
            <ul className="space-y-1.5 text-[13px] leading-5 text-white/95 sm:text-sm sm:leading-6">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:opacity-80">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#partner-portal"
            className="mt-8 inline-flex items-center gap-4 text-[11px] font-semibold tracking-[0.18em] sm:mt-10 sm:text-xs"
          >
            LEARN MORE
            <ArrowRule />
          </a>
        </div>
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
