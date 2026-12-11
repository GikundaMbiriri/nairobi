import Image from "next/image";
import { HeroUtilityBar } from "@/components/hero-utility-bar";

export function ApplicationPageHero() {
  return (
    <section>
      <header className="relative z-20 flex h-10 items-center justify-between overflow-hidden bg-white sm:h-12">
        <a
          href="/#trip-planning"
          className="relative z-[1] pl-4 text-[10px] font-medium tracking-[0.22em] text-[#0B1E4A] sm:pl-8 sm:text-[11px]"
        >
          PLAN YOUR TRIP
        </a>

        <a
          href="/"
          className="pointer-events-auto absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          aria-label="Visit Nairobi home"
        >
          <Image
            src="/photos/logos/Nairobi Logo_Colour1.png"
            alt="Visit Nairobi"
            width={1698}
            height={570}
            priority
            className="h-7 w-auto sm:h-8 md:h-9"
          />
        </a>

        <HeroUtilityBar />
      </header>

      <div className="relative isolate h-[clamp(300px,48vw,520px)] overflow-hidden bg-[#123]">
        <Image
          src="/photos/image_8fb03ac4.jpg"
          alt="Lion walking the savanna with the Nairobi skyline beyond"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[center_45%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/15"
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center text-white sm:px-10">
          <p className="text-[12px] font-semibold tracking-[0.14em] sm:text-[13px] md:text-[14px]">
            Ready to Make Your Move?
          </p>
          <h1 className="font-display mt-5 max-w-[min(92vw,28rem)] text-[clamp(1.7rem,4.6vw,3rem)] leading-[1.06] tracking-[0.01em] sm:mt-6 md:max-w-[34rem]">
            JOIN 1000&apos;S OF BUSINESSES CONNECTED TO NAIROBI&apos;S OFFICIAL
            TOURISM NETWORK.
          </h1>
        </div>
      </div>

      <div className="bg-[#0B1E4A] px-4 py-7 text-center sm:py-8 md:py-9">
        <h2 className="font-display text-[clamp(1.65rem,3.6vw,2.45rem)] tracking-[0.04em] text-white">
          PARTNERSHIP APPLICATION
        </h2>
      </div>
    </section>
  );
}
