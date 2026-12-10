"use client";

import Image from "next/image";
import { useRef } from "react";

const GAP_PX = 3;

const posts = [
  {
    src: "/photos/Sarova Stanley.jpeg",
    alt: "Fine dining tables set beside a rooftop pool overlooking the city",
    position: "object-[center_65%]",
  },
  {
    src: "/photos/Brew_Line_Tours_Group_Cheers.jpeg",
    alt: "Friends toasting drinks around a lively bar table",
    position: "object-center",
  },
  {
    src: "/photos/3839808227177056472.jpeg",
    alt: "Stacked deli sandwich and cold drink on a restaurant table",
    position: "object-center",
  },
  {
    src: "/photos/Hyatt.jpg",
    alt: "Rooftop infinity pool and lounge deck with a Nairobi view",
    position: "object-[70%_center]",
  },
  {
    src: "/photos/JW.jpeg",
    alt: "Hotel suite looking out over the Nairobi skyline",
    position: "object-[70%_center]",
  },
  {
    src: "/photos/12474280916257251312.jpeg",
    alt: "Sunlit outdoor patio dining under umbrellas and trees",
    position: "object-center",
  },
  {
    src: "/photos/unique-experiences-in-nairobi-wine-tastings-at-artcaffe-6878205.jpg",
    alt: "Wine tasting session along a warmly lit bar",
    position: "object-center",
  },
  {
    src: "/photos/Bureau_Riverwalk_1351.jpeg",
    alt: "People enjoying an outdoor riverside terrace",
    position: "object-center",
  },
];

export function SeeNairobi() {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + GAP_PX : Math.round(el.clientWidth * 0.35);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      id="see-nairobi"
      className="relative bg-[#F1F2F0] px-0 pb-14 pt-12 text-black sm:pb-16 sm:pt-14"
    >
      <h2 className="mx-[max(1rem,12vw)] text-center text-[1.55rem] font-extrabold tracking-tight sm:mx-[18vw] sm:text-[1.85rem] md:text-[2.05rem]">
        SEE NAIROBI FOR YOURSELF
      </h2>

      <div className="relative mt-8 sm:mt-10">
        {/* Design @1024: 18vw side margins, 11.1vw tiles, 3px gutters → ~5.5 visible */}
        <div className="relative mx-[max(1rem,12vw)] sm:mx-[18vw]">
          <div
            ref={scroller}
            className="flex gap-[3px] overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {posts.map((post) => (
              <article
                key={post.src}
                data-card
                className="relative aspect-[3/4] w-[14vw] min-w-[5.75rem] shrink-0 overflow-hidden sm:w-[11.1vw] sm:min-w-0"
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="12vw"
                  quality={90}
                  className={`object-cover ${post.position}`}
                />
                <span
                  className="absolute left-2 top-2 grid h-5 w-5 place-items-center text-white drop-shadow sm:left-2.5 sm:top-2.5 sm:h-6 sm:w-6"
                  aria-hidden
                >
                  <InstagramIcon />
                </span>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label="See more photos"
            className="absolute right-0 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full bg-[#12AFB9] text-white shadow-md transition hover:bg-[#0e969f] sm:h-10 sm:w-10"
          >
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] sm:h-[18px] sm:w-[18px]" fill="currentColor" aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11.2 1.3a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1ZM12 7.2A4.8 4.8 0 1 1 12 16.8 4.8 4.8 0 0 1 12 7.2Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z" />
    </svg>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d={direction === "right" ? "M7.5 4.5 13 10l-5.5 5.5" : "M12.5 4.5 7 10l5.5 5.5"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
