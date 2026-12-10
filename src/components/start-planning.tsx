import Image from "next/image";

export function StartPlanning() {
  return (
    <section id="start-planning" className="bg-[#F1F2F0]">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="relative min-h-[240px] overflow-hidden bg-[#1a2438] sm:min-h-[300px] lg:min-h-[340px]">
          <Image
            src="/photos/image_cd3dd8fb.jpg"
            alt="Three friends taking a selfie on a rooftop above the Nairobi skyline"
            fill
            sizes="(max-width: 1024px) 100vw, 65vw"
            quality={90}
            className="object-cover object-[center_42%]"
          />
        </div>

        <div className="flex flex-col justify-start bg-[#12AFB9] px-8 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-14">
          <h2 className="max-w-[13ch] text-[1.65rem] font-extrabold leading-[1.05] tracking-tight sm:text-[1.9rem] md:text-[2.15rem] lg:text-[2.4rem]">
            START PLANNING YOUR TRIP TODAY
          </h2>

          <a
            href="#trip-planning"
            className="mt-10 inline-flex items-center gap-4 text-[11px] font-semibold tracking-[0.22em] sm:mt-12 sm:text-xs"
          >
            LET&apos;S GO
            <ArrowRule />
          </a>
        </div>
      </div>
    </section>
  );
}

function ArrowRule() {
  return (
    <svg viewBox="0 0 120 12" className="h-3 w-20 sm:w-28" fill="none" aria-hidden>
      <path d="M0 6h108" stroke="currentColor" strokeWidth="1.25" />
      <path d="M102 1.4 114 6 102 10.6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
