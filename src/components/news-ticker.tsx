"use client";

import { useRef, type ReactNode } from "react";

const headlines = [
  "The Nairobi Festival is scheduled to run at Uhuru Park",
  "Maison Martell unveiled limited-edition VS and XO bottles at Sarit Expo Centre",
  "Artcaffè introduced its “Flavours of Home” menu on December 6",
];

export function NewsTicker() {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const el = scroller.current;
    if (!el) return;

    const distance = Math.max(220, Math.round(el.clientWidth * 0.55));
    const max = el.scrollWidth - el.clientWidth;
    const next = el.scrollLeft + direction * distance;

    if (direction === 1 && next >= max - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }

    if (direction === -1 && el.scrollLeft <= 4) {
      el.scrollTo({ left: max, behavior: "smooth" });
      return;
    }

    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <section className="relative z-20 bg-[#D9ED43] text-black shadow-[0_5px_12px_rgba(0,0,0,0.38)]">
      <h2 className="px-4 pt-5 text-center text-[1.65rem] font-extrabold leading-none tracking-tight sm:pt-6 sm:text-[2rem]">
        IN THE NEWS
      </h2>

      <div className="flex items-center gap-3 px-3 pb-5 pt-4 sm:gap-5 sm:px-6 sm:pb-6 sm:pt-5">
        <TickerButton label="Previous headlines" onClick={() => move(-1)}>
          <Chevron direction="left" />
        </TickerButton>

        <div
          ref={scroller}
          className="min-w-0 flex-1 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="News headlines"
        >
          <p className="w-max text-[13px] leading-none sm:text-[15px]">
            {headlines.map((headline, index) => (
              <span key={headline}>
                {index > 0 ? <span className="px-2.5 sm:px-3">|</span> : null}
                {headline}
              </span>
            ))}
          </p>
        </div>

        <TickerButton label="Next headlines" onClick={() => move(1)}>
          <Chevron direction="right" />
        </TickerButton>
      </div>
    </section>
  );
}

function TickerButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/80 transition-colors hover:bg-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      {children}
    </button>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden>
      <path
        d={direction === "left" ? "M14.5 6.5 9 12l5.5 5.5" : "M9.5 6.5 15 12l-5.5 5.5"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
