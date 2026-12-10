import Image from "next/image";
import { Libre_Baskerville } from "next/font/google";

const display = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const photoClip = "polygon(62% 0, 100% 0, 100% 100%, 51% 100%)";
const stripeClip = "polygon(59% 0, 62.2% 0, 51.2% 100%, 48.2% 100%)";

export function NightlifeFeature() {
  return (
    <section id="nightlife" className="relative z-0">
      <div className="relative isolate min-h-[360px] overflow-hidden bg-[#D9ED43] text-black sm:min-h-[420px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-white"
          style={{ clipPath: stripeClip }}
        />
        <div
          className="absolute inset-0 shadow-[-18px_0_28px_rgba(0,0,0,0.28)]"
          style={{ clipPath: photoClip }}
        >
          <Image
            src="/photos/unique-experiences-in-nairobi-wine-tastings-at-artcaffe-6878205.jpg"
            alt="Wine tasting at a warmly lit bar with shelves of bottles and guests gathered around the counter"
            fill
            sizes="45vw"
            quality={90}
            className="object-cover object-[58%_center]"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[19rem] flex-col px-5 py-7 sm:max-w-[48%] sm:px-8 sm:py-9 md:px-12 md:py-11">
          <p className="text-[11px] font-medium tracking-[0.22em]">NIGHTLIFE</p>
          <h2
            className={`${display.className} mt-3 text-[1.55rem] font-bold leading-[1.08] sm:text-[1.85rem] md:text-[2.15rem]`}
          >
            Things To Do in Kanairo This Weekend
          </h2>

          <div className="mt-6 flex gap-3 sm:mt-7">
            <span className="mt-0.5 flex shrink-0 gap-[3px]" aria-hidden>
              <span className="w-px self-stretch bg-black" />
              <span className="w-px self-stretch bg-black" />
            </span>
            <p className="max-w-[16rem] text-[13px] leading-5 sm:text-sm sm:leading-6">
              What&apos;s popping in Nairobi this weekend? From late-night parties
              to Sunday brunch and family fun. Updated Weekly.
            </p>
          </div>

          <a
            href="#nightlife"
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
