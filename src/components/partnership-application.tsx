import Image from "next/image";

const photoClip = "polygon(62% 0, 100% 0, 100% 100%, 51% 100%)";
const whiteStripe = "polygon(55.5% 0, 59.2% 0, 49.2% 100%, 45.5% 100%)";
const navyStripe = "polygon(59.2% 0, 62.2% 0, 51.5% 100%, 49.2% 100%)";

export function PartnershipApplication() {
  return (
    <section id="partnership-application" className="relative z-0">
      <div className="relative isolate min-h-[360px] overflow-hidden bg-[#12AFB9] text-white sm:min-h-[420px] md:min-h-[460px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-white"
          style={{ clipPath: whiteStripe }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[#1D2558]"
          style={{ clipPath: navyStripe }}
        />
        <div
          className="absolute inset-0 shadow-[-18px_0_28px_rgba(0,0,0,0.35)]"
          style={{ clipPath: photoClip }}
        >
          <Image
            src="/photos/artcaffe-friends.png"
            alt="Three friends laughing over dessert and champagne at a restaurant table"
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            quality={90}
            className="object-cover object-[58%_center]"
          />
        </div>

        <div className="relative z-10 flex min-h-[360px] w-full max-w-[19rem] flex-col justify-center px-5 py-8 sm:min-h-[420px] sm:max-w-[50%] sm:px-8 sm:py-10 md:min-h-[460px] md:px-12 md:py-12">
          <h2 className="font-slab text-[1.85rem] font-black leading-[0.95] tracking-tight sm:text-[2.2rem] md:text-[2.55rem]">
            Partnership Application
          </h2>

          <a
            href="/partnerships/application"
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
