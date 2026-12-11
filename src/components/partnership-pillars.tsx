const pillars = [
  {
    title: "WHEN WE MOVE, YOU MOVE",
    body: "When Nairobi wins, our partners win. Our destination marketing, MICE bookings, and global tourism campaigns create commercial opportunities that flow directly to your business.",
  },
  {
    title: "BE AT THE FOREFRONT",
    body: "You should always know what's happening in Nairobi before anyone else. Expect proactive updates, insider access, and priority opportunities to be first in the room.",
  },
  {
    title: "OUR DIVERSE NEIGHBORHOODS ARE THE FABRIC OF WHO WE ARE",
    body: "Nairobi is not just one hub—it is a vibrant mosaic of neighborhoods and cultures. Your partnership should reflect that richness, spanning all 17 sub-counties across the capital.",
  },
  {
    title: "NAIROBI SHOWS UP IN DIFFERENT WAYS IN DIFFERENT PLACES",
    body: "More in-person engagement. More activations across your communities. More of us at your table—through familiarization (FAM) trips, media hosting, and collaborative marketing content.",
  },
  {
    title: "KNOWLEDGE IS POWER",
    body: "Actionable data, market research, and visitor insights that empower your business to make strategic decisions. We provide the education, resources, and tools to help you understand Nairobi's visitor economy and maximize your place in it.",
  },
  {
    title: "NAIROBI HAS NEVER BEEN AFRAID TO BE OUT IN FRONT",
    body: "Boldness. Innovating together. Positioning Nairobi—and our partners—as trailblazers in the regional and global conversation on travel, tourism, and hospitality.",
  },
] as const;

export function PartnershipPillars() {
  return (
    <section
      id="partnership-pillars"
      className="bg-[#1A1A1A] px-[max(1rem,6vw)] py-14 text-center text-white sm:px-[8vw] sm:py-16 md:py-20"
    >
      <div className="mx-auto flex max-w-[42rem] items-center gap-4 sm:gap-5">
        <span aria-hidden className="h-px flex-1 bg-white/25" />
        <h2 className="font-display shrink-0 text-[13px] tracking-[0.14em] sm:text-[14px] md:text-[15px]">
          PARTNERSHIP PILLARS
        </h2>
        <span aria-hidden className="h-px flex-1 bg-white/25" />
      </div>

      <div className="mx-auto mt-12 flex max-w-[40rem] flex-col gap-12 sm:mt-14 sm:gap-14 md:mt-16 md:gap-16">
        {pillars.map((pillar) => (
          <article key={pillar.title}>
            <h3 className="font-slab text-[clamp(1.05rem,2.4vw,1.45rem)] font-black leading-[1.15] tracking-tight text-[#12AFB9]">
              {pillar.title}
            </h3>
            <p className="mx-auto mt-3 max-w-[36rem] text-[14px] leading-[1.65] text-white/95 sm:mt-3.5 sm:text-[15px] sm:leading-[1.7] md:text-[16px]">
              {pillar.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
