export function PartnershipsAdvertise() {
  return (
    <section
      id="advertise"
      className="scroll-mt-24 bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-4 text-black sm:px-[8vw] sm:pb-20 sm:pt-6 md:pb-24"
    >
      <div className="mx-auto grid max-w-[56rem] gap-10 border-t border-black/15 pt-12 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] sm:items-start sm:gap-12 sm:pt-14 md:gap-16">
        <div>
          <h2 className="font-slab text-[clamp(1.45rem,3.2vw,2.15rem)] font-black leading-[1.1] tracking-tight">
            Advertise on VisitNairobiCity.com
          </h2>
          <p className="mt-5 max-w-[34rem] text-[14px] leading-6 text-black/85 sm:mt-6 sm:text-[15px] sm:leading-7">
            Advertising opportunities are exclusive to official Visit Nairobi
            partners. Reach travelers actively planning trips to Nairobi and
            connect your brand with high-intent visitors across our destination
            platform.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 sm:pt-1">
          <p className="text-[11px] font-extrabold tracking-[0.14em] sm:text-[12px]">
            REACH YOUR TARGET AUDIENCE
          </p>
          <a
            href="#advertise"
            className="inline-flex items-center justify-center bg-[#12AFB9] px-7 py-3 text-[12px] font-extrabold tracking-[0.12em] text-white transition hover:brightness-110 sm:px-8 sm:text-[13px]"
          >
            LEARN MORE
          </a>
        </div>
      </div>
    </section>
  );
}
