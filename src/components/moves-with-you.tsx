import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const photoClip = "polygon(62% 0, 100% 0, 100% 100%, 51% 100%)";
const navyStripe = "polygon(55.5% 0, 60% 0, 49% 100%, 44.5% 100%)";
const lightStripe = "polygon(60% 0, 62.3% 0, 51.3% 100%, 49% 100%)";

export function MovesWithYou() {
  return (
    <section id="accessibility" className="relative z-0">
      <div className="relative isolate min-h-[360px] overflow-hidden bg-[#12AFB9] text-white sm:min-h-[420px] md:min-h-[460px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[#1D2558]"
          style={{ clipPath: navyStripe }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[#F1F2F0]"
          style={{ clipPath: lightStripe }}
        />
        <div
          className="absolute inset-0 shadow-[-18px_0_28px_rgba(0,0,0,0.35)]"
          style={{ clipPath: photoClip }}
        >
          <Image
            src="/photos/moves-with-you-hires.jpg"
            alt="Two smiling travelers in wheelchairs on a waterfront promenade with the city skyline behind them"
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            quality={90}
            priority
            className="object-cover object-[22%_center]"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[19rem] flex-col px-5 py-8 sm:max-w-[50%] sm:px-8 sm:py-10 md:px-12 md:py-12">
          <h2
            className={`${display.className} text-[1.85rem] leading-[0.95] tracking-[0.02em] sm:text-[2.2rem] md:text-[2.55rem]`}
          >
            Nairobi Moves With You: A City That Welcomes Every Traveler
          </h2>

          <div className="mt-6 flex gap-3 sm:mt-7">
            <span className="mt-0.5 flex shrink-0 gap-[3px]" aria-hidden>
              <span className="w-px self-stretch bg-white" />
              <span className="w-px self-stretch bg-white" />
            </span>
            <p className="max-w-[16rem] text-[13px] leading-5 text-white/95 sm:text-sm sm:leading-6">
              Visit Nairobi partners with global accessibility leaders to elevate
              barrier-free travel across the city.
            </p>
          </div>

          <a
            href="#accessibility"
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
