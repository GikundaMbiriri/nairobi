export function PartnershipsIntro() {
  return (
    <section
      id="partnership"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] py-10 text-black sm:px-[8vw] sm:py-12 md:py-14"
    >
      <nav aria-label="Breadcrumb" className="text-[11px] font-semibold tracking-[0.04em] sm:text-xs">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <a href="/" className="transition hover:text-[#12AFB9]">
              home
            </a>
          </li>
          <li aria-hidden className="text-black/50">
            &gt;
          </li>
          <li className="text-black/70">partnership</li>
        </ol>
      </nav>

      <h2 className="font-display mt-8 text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.9] tracking-tight sm:mt-10">
        PARTNERSHIP
      </h2>

      <div className="mt-8 max-w-[38rem] sm:mt-10 md:mt-12">
        <div className="flex gap-4 sm:gap-5">
          <span className="mt-1 flex h-[4.75rem] shrink-0 gap-[3px] sm:h-[5.5rem]" aria-hidden>
            <span className="w-px self-stretch bg-black" />
            <span className="h-[72%] w-px bg-black" />
          </span>

          <div>
            <h3 className="font-slab text-[1.35rem] font-bold leading-tight sm:text-[1.55rem] md:text-[1.7rem]">
              When we move. You move.
            </h3>
            <p className="mt-4 max-w-[34rem] text-[14px] leading-6 text-black/85 sm:text-[15px] sm:leading-7">
              Visit Nairobi partners with a growing network of hotels, restaurants,
              venues, festivals, and experience makers across the city. Together we
              put Nairobi on more itineraries—and help partners reach travelers who
              are ready to explore, book, and come back.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-8">
              <a
                href="/partnerships/application"
                className="text-[11px] font-extrabold tracking-[0.16em] transition hover:text-[#12AFB9] sm:text-xs"
              >
                BECOME A PARTNER
              </a>
              <a
                href="/partnerships/application"
                className="text-[11px] font-extrabold tracking-[0.16em] transition hover:text-[#12AFB9] sm:text-xs"
              >
                LEARN MORE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
