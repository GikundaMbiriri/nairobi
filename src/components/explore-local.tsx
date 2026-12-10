"use client";

import Image from "next/image";
import { useRef } from "react";

const GAP_PX = 16;

const places = [
  {
    src: "/photos/Hyatt.jpg",
    alt: "Luxury rooftop pool with wooden lounge chairs and city views",
  },
  {
    src: "/photos/Blankets.jpeg",
    alt: "Crowd gathered outdoors at a lively festival event",
  },
  {
    src: "/photos/image_5aeb03ea.jpg",
    alt: "Friends posing in front of a colorful Nairobi matatu and mural",
  },
  {
    src: "/photos/image_ae581f17.jpg",
    alt: "Street cook grilling nyama choma at a bustling night market",
  },
  {
    src: "/photos/image_8fb03ac4.jpg",
    alt: "Lion walking the savanna with the Nairobi skyline beyond",
  },
  {
    src: "/photos/Museum.jpg",
    alt: "Wildlife exhibit inside the Nairobi National Museum",
  },
  {
    src: "/photos/image_cd3dd8fb.jpg",
    alt: "Friends taking a rooftop selfie above Nairobi",
  },
];

export function ExploreLocal() {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + GAP_PX : Math.round(el.clientWidth * 0.5);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      id="explore-local"
      className="relative bg-[#F1F2F0] px-0 pb-16 pt-6 text-black sm:pb-20 sm:pt-8"
    >
      <h2 className="mx-[max(1rem,6vw)] text-center text-[1.55rem] font-extrabold tracking-tight sm:mx-[8vw] sm:text-[1.85rem] md:text-[2.05rem]">
        EXPLORE LIKE A LOCAL
      </h2>

      <div className="mt-8 sm:mt-10">
        {/* Design @1024: 8vw side margins, 16.2vw tiles, 16px gutters → ~5 with peek */}
        <div className="mx-[max(1rem,6vw)] sm:mx-[8vw]">
          <div
            ref={scroller}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {places.map((place) => (
              <article
                key={place.src}
                data-card
                className="relative aspect-square w-[min(20vw,11.5rem)] shrink-0 overflow-hidden sm:w-[16.2vw] sm:min-w-0"
              >
                <Image
                  src={place.src}
                  alt={place.alt}
                  fill
                  sizes="17vw"
                  quality={90}
                  className="object-cover"
                />
              </article>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-center gap-6 sm:mt-8 sm:gap-7">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous experiences"
            className="grid h-9 w-9 place-items-center text-[#12AFB9] transition hover:text-[#0e969f] sm:h-10 sm:w-10"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next experiences"
            className="grid h-9 w-9 place-items-center text-[#12AFB9] transition hover:text-[#0e969f] sm:h-10 sm:w-10"
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 28 28" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" aria-hidden>
      <path
        d={direction === "right" ? "M10 6.5 19 14l-9 7.5" : "M18 6.5 9 14l9 7.5"}
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
