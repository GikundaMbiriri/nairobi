const benefits = [
  {
    title: "Profile on VisitNairobiCity.com",
    body: "Acquire a listing on our official tourism site with 2M+ annual visitors.",
    highlight: true,
  },
  {
    title: "Sales and Service Leads:",
    body: "Receive qualified leads from event planners and conventions.",
  },
  {
    title: "Access to Visit Nairobi Events:",
    body: "Attend free seminars, networking mixers, and special events.",
  },
  {
    title: "FAM and Site Tours:",
    body: "Gain exposure to media and planners through curated tours that influence bookings.",
  },
  {
    title: "Official Visit Nairobi Collateral:",
    body: "Enjoy access to the Visitors Guide, display maps, rack cards, brochures, and stickers.",
  },
  {
    title: "Partner Portal Access:",
    body: "View leads, reports, calendars, and updates in one central hub.",
  },
  {
    title: "Partner Newsletter:",
    body: "Stay informed with trends, stats, and partner tools. Delivered monthly.",
  },
] as const;

const addOns = [
  {
    title: "Annual City Calendar",
    body: "A proactive marketing tool giving you access to conventions, sporting events, festivals, and citywide moments that drive visitor demand.",
  },
  {
    title: "Convention Calendar + Sales Activity Report",
    body: "Weekly reports on sales activities, pending bids, and upcoming conventions to help you plan outreach and maximize bookings.",
  },
] as const;

export function ApplicationPackage() {
  return (
    <section className="bg-[#F1F2F0] px-[max(1rem,8vw)] py-14 text-black sm:py-16 md:py-20">
      <div className="mx-auto max-w-[38rem]">
        <h2 className="font-slab text-[clamp(1.35rem,2.8vw,1.75rem)] font-black leading-[1.2] tracking-tight">
          Annual Partnership Package: $230*
        </h2>

        <ul className="mt-7 space-y-3.5 sm:mt-8 sm:space-y-4">
          {benefits.map((item) => (
            <li key={item.title} className="text-[14px] leading-[1.55] sm:text-[15px] sm:leading-[1.6]">
              <span
                className={`font-bold ${
                  "highlight" in item && item.highlight
                    ? "text-[#E23A32]"
                    : "text-black"
                }`}
              >
                {item.title}
              </span>{" "}
              <span className="text-black/85">{item.body}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-[12px] italic text-black/65 sm:mt-6 sm:text-[13px]">
          *Opportunities are based on location and/or business type
        </p>

        <h3 className="mt-12 text-[1.05rem] font-bold tracking-tight sm:mt-14 sm:text-[1.15rem]">
          Add Ons
        </h3>

        <ul className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
          {addOns.map((item) => (
            <li key={item.title} className="text-[14px] leading-[1.55] sm:text-[15px] sm:leading-[1.6]">
              <span className="font-bold">{item.title}</span>
              <span className="mt-1 block text-black/85">{item.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
