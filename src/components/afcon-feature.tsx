import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const photoClip = "polygon(62% 0, 100% 0, 100% 100%, 51% 100%)";
const stripeClip = "polygon(59% 0, 62.2% 0, 51.2% 100%, 48.2% 100%)";

export function AfconFeature() {
  return (
    <section id="afcon" className="relative z-0">
      <div className="relative isolate min-h-[400px] overflow-hidden bg-[#12AFB9] text-white sm:min-h-[460px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[#1D2558]"
          style={{ clipPath: stripeClip }}
        />
        <div
          className="absolute inset-0 shadow-[-18px_0_28px_rgba(0,0,0,0.35)]"
          style={{ clipPath: photoClip }}
        >
          <Image
            src="/photos/afcon-fans.png"
            alt="Football fans with painted faces cheering and waving South African flags"
            fill
            sizes="45vw"
            quality={90}
            className="object-cover object-[62%_center]"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[19rem] flex-col px-5 py-8 sm:max-w-[50%] sm:px-8 sm:py-10 md:px-12 md:py-12">
          <h2
            className={`${display.className} text-[2rem] leading-[0.92] tracking-[0.02em] sm:text-[2.35rem] md:text-[2.7rem]`}
          >
            COUNTDOWN TO AFCON 2027 IN NAIROBI
          </h2>

          <div className="mt-6 flex gap-3 sm:mt-7">
            <span className="mt-0.5 flex shrink-0 gap-[3px]" aria-hidden>
              <span className="w-px self-stretch bg-white" />
              <span className="w-px self-stretch bg-white" />
            </span>
            <p className="max-w-[16rem] text-[13px] leading-5 text-white/95 sm:text-sm sm:leading-6">
              From brand-new stadiums to electric matchday nights, Nairobi is
              getting ready for Africa&apos;s biggest football stage. Be part of
              history.
            </p>
          </div>

          <a
            href="#afcon"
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
