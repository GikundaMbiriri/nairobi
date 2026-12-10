"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { metroDestinations } from "@/components/metro-destinations-data";

const NairobiMap = dynamic(
  () =>
    import("@/components/nairobi-map").then((m) => m.NairobiMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[22rem] items-center justify-center bg-[#2a3148] text-sm font-semibold tracking-[0.2em] text-white">
        MAP
      </div>
    ),
  },
);

export function MetroDestinations() {
  const [activeId, setActiveId] = useState<string>(metroDestinations[0].id);

  return (
    <section
      id="destinations"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-12 text-black sm:px-[8vw] sm:pb-20 sm:pt-14"
    >
      <h2 className="text-center text-[1.35rem] font-extrabold tracking-tight sm:text-[1.65rem] md:text-[1.9rem]">
        EXPLORE NAIROBI METRO AREA DESTINATIONS
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.65fr)] lg:gap-8 xl:gap-10">
        {/* Destination cards */}
        <div className="flex flex-col gap-6 sm:gap-7">
          {metroDestinations.map((dest) => {
            const active = dest.id === activeId;
            return (
              <article
                key={dest.id}
                className={`overflow-hidden border bg-white transition ${
                  active
                    ? "border-[#12AFB9] shadow-[0_0_0_1px_#12AFB9]"
                    : "border-[#d5d7d4]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(dest.id)}
                  className="block w-full text-left"
                  aria-pressed={active}
                  aria-label={`Show ${dest.name} on map`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={dest.src}
                      alt={dest.alt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 34vw"
                      quality={90}
                      className="object-cover transition duration-500 hover:scale-[1.03]"
                      style={
                        dest.objectPosition
                          ? { objectPosition: dest.objectPosition }
                          : undefined
                      }
                    />
                  </div>
                </button>

                <div className="border-t border-[#d5d7d4] px-4 py-4 sm:px-5 sm:py-5">
                  <h3 className="text-[1.05rem] font-extrabold tracking-tight sm:text-[1.15rem]">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-5 text-black/80 sm:text-sm sm:leading-6">
                    {dest.blurb}
                  </p>
                  <a
                    href={dest.href}
                    className="mt-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] sm:text-xs"
                    onClick={() => setActiveId(dest.id)}
                  >
                    LEARN MORE
                    <ArrowRule />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Map — sticky on desktop to span card stack */}
        <div className="relative min-h-[22rem] overflow-hidden lg:sticky lg:top-6 lg:h-[min(70vh,42rem)] lg:min-h-[min(70vh,42rem)] lg:self-start">
          <div className="absolute inset-0 min-h-[22rem] lg:min-h-0">
            <NairobiMap
              destinations={metroDestinations}
              activeId={activeId}
              onSelect={setActiveId}
            />
          </div>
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
