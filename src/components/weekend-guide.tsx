import Image from "next/image";
import { Libre_Baskerville } from "next/font/google";

const display = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export function WeekendGuide() {
  return (
    <section
      id="weekend"
      className="relative isolate min-h-[min(72vw,34rem)] overflow-hidden bg-[#1a1520] text-white sm:min-h-[28rem] md:min-h-[32rem]"
    >
      <Image
        src="/photos/weekend-things-to-do.png"
        alt="Couple playing arcade games at an entertainment venue in Nairobi"
        fill
        sizes="100vw"
        quality={90}
        className="object-cover object-[62%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent"
      />

      <div className="relative z-10 flex min-h-[min(72vw,34rem)] items-end px-[max(1.25rem,8vw)] pb-10 pt-24 sm:min-h-[28rem] sm:pb-12 md:min-h-[32rem] md:pb-14">
        <div className="max-w-[22rem] sm:max-w-[26rem] md:max-w-[28rem]">
          <h2
            className={`${display.className} text-[1.85rem] leading-[1.05] sm:text-[2.35rem] md:text-[2.7rem]`}
          >
            <span className="text-[1.15em]">10</span> Things To Do in Nairobi
            This Weekend
          </h2>
          <p className="mt-4 max-w-[20rem] text-[13px] leading-6 text-white/90 sm:mt-5 sm:text-sm sm:leading-7">
            What&apos;s happening in Nairobi this weekend? From buzzing nightlife to
            family-friendly events. Updated Weekly.
          </p>
          <a
            href="#weekend"
            className="mt-7 inline-flex items-center gap-4 text-[11px] font-semibold tracking-[0.18em] sm:mt-8 sm:text-xs"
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
