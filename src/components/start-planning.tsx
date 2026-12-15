import Image from "next/image";

export function StartPlanning() {
  return (
    <section id="start-planning" className="relative overflow-hidden bg-[#1a2438]">
      <div className="relative min-h-[260px] w-full sm:min-h-[320px] md:min-h-[360px] lg:min-h-[400px]">
        <Image
          src="/photos/image_cd3dd8fb.jpg"
          alt="Friends taking a selfie above the Nairobi skyline"
          fill
          sizes="100vw"
          quality={90}
          className="object-cover object-[center_40%]"
        />

        <div className="absolute inset-x-0 top-0 flex justify-end px-[max(1rem,4vw)] pt-[max(1rem,3.5vw)] sm:px-[max(1.25rem,5vw)] sm:pt-[max(1.25rem,3.25vw)]">
          <div className="w-[min(100%,20rem)] bg-[#12AFB9] px-7 py-8 text-center text-white sm:w-[min(42%,22rem)] sm:px-8 sm:py-9 md:w-[min(38%,24rem)] md:px-9 md:py-10 lg:w-[min(34%,26rem)]">
            <h2 className="font-display mx-auto max-w-[14ch] text-[clamp(1.35rem,2.8vw,2.15rem)] leading-[1.05] tracking-[0.02em]">
              START PLANNING YOUR TRIP TODAY
            </h2>

            <a
              href="/#trip-planning"
              className="mt-7 inline-flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.2em] transition hover:opacity-90 sm:mt-8 sm:gap-4 sm:text-xs"
            >
              LET&apos;S GO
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
    <svg
      viewBox="0 0 120 12"
      className="h-2.5 w-16 sm:h-3 sm:w-24"
      fill="none"
      aria-hidden
    >
      <path d="M0 6h108" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M102 1.4 114 6 102 10.6"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}
