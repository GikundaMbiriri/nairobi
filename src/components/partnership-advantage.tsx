const stats = [
  "18 million web referrals to member organizations",
  "4 million+ website visitors (98% first-time users)",
  "139 million social media impressions",
] as const;

const benefits = [
  {
    title: "Profile on VisitNairobiCity.com:",
    body: "Acquire a dedicated listing on our official destination platform reaching 2M+ annual visitors.",
  },
  {
    title: "Sales and MICE Leads:",
    body: "Receive qualified business leads directly from event planners, conferences, and international delegations.",
  },
  {
    title: "Access to Visit Nairobi Events:",
    body: "Attend complimentary industry seminars, networking mixers, and exclusive city activations.",
  },
  {
    title: "FAM and Site Tours:",
    body: "Gain direct exposure to international media, travel trade, and planners through curated familiarization tours that drive bookings.",
  },
  {
    title: "Official Visit Nairobi Collateral:",
    body: "Enjoy access to branded city maps, rack cards, visitor guides, and stickers designed to guide and inspire travelers.",
  },
  {
    title: "Partner Portal Access:",
    body: "View leads, market reports, event calendars, and city updates in one centralized digital hub.",
  },
  {
    title: "Partner Newsletter:",
    body: "Stay informed with visitor trends, tourism stats, and partner growth tools—delivered monthly.",
  },
] as const;

export function PartnershipAdvantage() {
  return (
    <section
      id="partnership-advantage"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] py-14 text-black sm:px-[8vw] sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-[44rem]">
        <h2 className="font-slab text-[clamp(1.65rem,3.8vw,2.55rem)] font-black leading-[1.05] tracking-tight text-[#E23A32]">
          The Visit Nairobi Partnership Advantage
        </h2>

        <p className="mt-5 text-[14px] font-semibold tracking-[0.01em] sm:mt-6 sm:text-[15px]">
          1,100+ partners | 92.13% retention rate
        </p>

        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-[14px] leading-6 sm:mt-6 sm:text-[15px] sm:leading-7">
          {stats.map((stat) => (
            <li key={stat}>{stat}</li>
          ))}
        </ul>

        <ul className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="text-[14px] leading-6 sm:text-[15px] sm:leading-7">
              <span className="font-slab font-black text-[#12AFB9]">
                {benefit.title}
              </span>{" "}
              <span className="text-black/90">{benefit.body}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3 sm:mt-12 sm:gap-4">
          <a
            href="/partnerships/application"
            className="inline-flex items-center justify-center bg-[#12AFB9] px-7 py-3 text-[12px] font-extrabold tracking-[0.12em] text-white transition hover:brightness-110 sm:px-8 sm:text-[13px]"
          >
            JOIN TODAY
          </a>
          <a
            href="/partnerships/application"
            className="inline-flex items-center justify-center bg-[#12AFB9] px-7 py-3 text-[12px] font-extrabold tracking-[0.12em] text-white transition hover:brightness-110 sm:px-8 sm:text-[13px]"
          >
            LEARN MORE
          </a>
        </div>
      </div>
    </section>
  );
}
