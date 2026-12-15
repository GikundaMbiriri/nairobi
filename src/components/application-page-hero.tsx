import Image from "next/image";
import { HeroUtilityBar } from "@/components/hero-utility-bar";

export function ApplicationPageHero() {
  return (
    <section>
      <header className="relative z-20 flex h-10 items-center justify-between bg-white sm:h-12">
        <a
          href="/#trip-planning"
          className="relative z-[1] pl-5 text-[11px] font-semibold tracking-[0.2em] text-[#0B1E4A] sm:pl-8 sm:text-[12px]"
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
            className="h-8 w-auto sm:h-10 md:h-[2.75rem]"
          />
        </a>

        <HeroUtilityBar />
      </header>

      <div className="relative isolate h-[clamp(340px,52vw,580px)] overflow-hidden bg-[#123]">
        <Image
          src="/photos/image_8fb03ac4.jpg"
          alt="Lion walking the savanna with the Nairobi skyline beyond"
          fill
          priority
          sizes="100vw"
          quality={92}
          className="object-cover object-[center_42%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/45"
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white sm:px-12 md:px-16">
          <p className="text-[13px] font-semibold tracking-[0.04em] sm:text-[14px] md:text-[15px]">
            Ready to Make Your Move?
          </p>
          <h1 className="font-display mt-4 w-full max-w-[56rem] text-[clamp(1.85rem,4.8vw,3.25rem)] leading-[1.05] tracking-[0.02em] sm:mt-5">
            JOIN 1000&apos;S OF BUSINESSES CONNECTED TO NAIROBI&apos;S
            <br />
            OFFICIAL TOURISM NETWORK.
          </h1>
        </div>
      </div>

      <div className="bg-[#0B1E4A] px-4 py-6 text-center sm:py-7 md:py-8">
        <h2 className="font-display text-[clamp(1.55rem,3.4vw,2.35rem)] tracking-[0.05em] text-white">
          PARTNERSHIP APPLICATION
        </h2>
      </div>
    </section>
  );
}
