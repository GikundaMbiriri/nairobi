import Image from "next/image";

const photoClip = "polygon(62% 0, 100% 0, 100% 100%, 51% 100%)";
const stripeClip = "polygon(59% 0, 62.2% 0, 51.2% 100%, 48.2% 100%)";

export function DiningFeature() {
  return (
    <section id="dining" className="relative z-0 bg-[#0B1E4A]">
      <div className="relative isolate min-h-[340px] overflow-hidden bg-[#D9ED43] text-black sm:min-h-[400px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-white"
          style={{ clipPath: stripeClip }}
        />
        <div className="absolute inset-0" style={{ clipPath: photoClip }}>
          <Image
            src="/photos/artcaffe-friends.png"
            alt="Three friends laughing over dessert and champagne at a restaurant table"
            fill
            sizes="45vw"
            quality={90}
            className="object-cover object-[64%_center] md:object-center"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[19rem] flex-col px-5 py-7 sm:max-w-[50%] sm:px-8 sm:py-9 md:px-12 md:py-11">
          <p className="text-[11px] font-medium tracking-[0.22em]">DINING</p>
          <h2 className="mt-3 text-[1.45rem] font-extrabold leading-[1.05] tracking-tight sm:text-[1.7rem] md:text-[2rem]">
            Artcaffe introduced its &quot;Flavours of Home&quot; menu on December&nbsp;6
          </h2>

          <div className="mt-6 flex gap-3 sm:mt-7">
            <span className="mt-0.5 flex shrink-0 gap-[3px]" aria-hidden>
              <span className="w-px self-stretch bg-black" />
              <span className="w-px self-stretch bg-black" />
            </span>
            <p className="max-w-[15.5rem] text-[13px] leading-5 sm:text-sm sm:leading-6">
              Artcaffè introduced its &quot;Flavours of Home&quot; menu on December 6, 2026,
              alongside plans for 12 new branches.
            </p>
          </div>

          <a
            href="#dining"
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
