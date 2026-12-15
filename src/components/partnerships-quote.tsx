import Image from "next/image";

export function PartnershipsQuote() {
  return (
    <section
      id="mission"
      className="relative overflow-hidden bg-[#D9ED43] text-black"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-32deg, transparent 0 14px, rgba(0,0,0,0.55) 14px 15px)",
        }}
      />

      <div className="relative mx-auto flex min-h-[30rem] max-w-[1200px] flex-col px-[max(1rem,6vw)] pt-12 sm:min-h-[34rem] sm:flex-row sm:items-stretch sm:px-[8vw] sm:pt-14 md:min-h-[38rem] md:pt-16">
        <div className="relative z-10 flex flex-1 flex-col justify-center pb-8 sm:max-w-[58%] sm:pb-16 md:pb-20">
          <div className="flex gap-3 sm:gap-4">
            <span
              className="mt-1 flex h-[5.5rem] shrink-0 gap-[3px] sm:h-[6.5rem]"
              aria-hidden
            >
              <span className="w-px self-stretch bg-black" />
              <span className="w-px self-stretch bg-black" />
            </span>

            <div className="min-w-0">
              <p className="font-display text-[clamp(1.15rem,2.6vw,1.85rem)] leading-[1.15] tracking-[0.01em]">
                NAIROBI IS THRIVING, AND MILLIONS OF VISITORS ARE MAKING THEIR WAY
                TO OUR CAPITAL EVERY YEAR. OUR MISSION IS TO ENSURE EVERY SINGLE
                GUEST LEAVES WITH A FULL HEART—AND AN IRRESISTIBLE DESIRE TO SHARE
                THE WARMTH, ENERGY, AND JOY THEY EXPERIENCED IN THE GREEN CITY IN
                THE SUN.
              </p>
              <p className="mt-6 text-[12px] font-extrabold tracking-[0.04em] sm:mt-7 sm:text-[13px]">
                Johnson Sakaja, Governor, Nairobi City County
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-20 flex flex-1 items-end justify-center sm:justify-end">
          <Image
            src="/photos/Sakaja.png"
            alt="Johnson Sakaja, Governor of Nairobi City County"
            width={900}
            height={1100}
            quality={95}
            priority
            className="h-auto w-[min(78vw,20rem)] max-w-none object-contain object-bottom sm:w-[min(44vw,24rem)] md:w-[min(38vw,26rem)]"
          />
        </div>
      </div>
    </section>
  );
}
