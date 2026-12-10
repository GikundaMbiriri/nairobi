"use client";

import Image from "next/image";
import { useState } from "react";
import { Libre_Baskerville, Roboto_Slab } from "next/font/google";

const display = Roboto_Slab({
  weight: ["700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const body = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const events = [
  {
    date: "December 10 to January 18, 2027",
    title: "Wine Tastings & Late Nights in Westlands",
    summary:
      "What’s popping in Nairobi this weekend? From intimate tasting rooms to late-night bars and Sunday brunch — updated weekly for after-dark plans.",
    href: "#nightlife",
    src: "/photos/unique-experiences-in-nairobi-wine-tastings-at-artcaffe-6878205.jpg",
    alt: "Wine tasting along a warmly lit bar with shelves of bottles",
  },
  {
    date: "December 10 to December 31",
    title: "Blankets & Wine: Festive Season Sessions",
    summary:
      "Nairobi’s iconic open-air festival returns with live music, local food, and sunset sessions across the city. Catch the season’s best outdoor nights before the year wraps.",
    href: "#events",
    src: "/photos/Blankets.jpeg",
    alt: "Crowd gathered at an outdoor Blankets & Wine festival evening",
  },
  {
    date: "December 8 to December 23",
    title: "Karen Blixen Museum Christmas Markets",
    summary:
      "Christmas markets and candlelit garden walks at the foot of the Ngong Hills. Browse handmade gifts, taste seasonal treats, and soak up festive Karen evenings.",
    href: "#events",
    src: "/photos/GreektownNFLDay2-0510-1.jpeg",
    alt: "Festive outdoor market street lined with lights and visitors",
  },
  {
    date: "December 8 to December 10",
    title: "Nation Shopping Festival at KICC",
    summary:
      "Pop-ups, fashion, and holiday gifting under one roof at KICC. Discover Nairobi makers, limited drops, and end-of-year deals before the season closes.",
    href: "#shopping",
    src: "/photos/Nation shopping festival.jpeg",
    alt: "Ribbon cutting and guests at the Nation Shopping Festival",
  },
  {
    date: "Ongoing through 2027",
    title: "Countdown to AFCON 2027 in Nairobi",
    summary:
      "From brand-new stadiums to electric matchday nights, Nairobi is preparing for Africa’s biggest football stage. Follow the road to tournament kickoff.",
    href: "#afcon",
    src: "/photos/afcon-fans.png",
    alt: "Football fans cheering with painted faces and flags",
  },
] as const;

export function UpcomingEvents() {
  const [index, setIndex] = useState(0);
  const event = events[index];

  function go(delta: number) {
    setIndex((i) => (i + delta + events.length) % events.length);
  }

  return (
    <section
      id="upcoming-events"
      className="relative isolate min-h-[28rem] overflow-hidden bg-[#F7E590] text-black sm:min-h-[32rem] md:min-h-[36rem]"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[#1D2558]"
        style={{ clipPath: "polygon(62% 0, 100% 0, 100% 100%, 40% 100%)" }}
      />

      {/* Left: title + arrows */}
      <div className="relative z-20 flex flex-col items-center px-6 pt-10 sm:absolute sm:left-0 sm:top-[18%] sm:w-[42%] sm:pt-0 md:top-[20%]">
        <h2 className="text-center text-[1.55rem] font-extrabold tracking-tight sm:text-[1.85rem] md:text-[2.15rem]">
          UPCOMING EVENTS
        </h2>
        <div className="mt-5 flex gap-3 sm:mt-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous event"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1D2558] text-white transition hover:bg-[#151c42] sm:h-12 sm:w-12"
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next event"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1D2558] text-white transition hover:bg-[#151c42] sm:h-12 sm:w-12"
          >
            <Chevron dir="right" />
          </button>
        </div>
      </div>

      {/* Circular image */}
      <div className="relative z-10 mx-auto mt-8 aspect-square w-[min(78vw,17rem)] overflow-hidden rounded-full sm:absolute sm:left-1/2 sm:top-1/2 sm:mt-0 sm:h-[min(48vw,24rem)] sm:w-[min(48vw,24rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 md:h-[26rem] md:w-[26rem] lg:h-[28rem] lg:w-[28rem]">
        <Image
          key={event.src}
          src={event.src}
          alt={event.alt}
          fill
          sizes="(max-width: 639px) 78vw, 28rem"
          quality={90}
          className="object-cover"
        />
      </div>

      {/* Right: slide content */}
      <div className="relative z-20 mx-auto flex max-w-[22rem] flex-col items-center px-6 pb-12 pt-8 text-center text-white sm:absolute sm:right-0 sm:top-1/2 sm:mx-0 sm:w-[42%] sm:-translate-y-1/2 sm:pb-0 sm:pt-0 md:pr-6">
        <div className="flex justify-center gap-2.5" role="tablist" aria-label="Event slides">
          {events.map((e, i) => (
            <button
              key={e.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                i === index ? "bg-[#00AFB9]" : "bg-white"
              }`}
            />
          ))}
        </div>

        <p
          className={`${body.className} mt-6 text-[0.8rem] tracking-wide text-white/90 sm:mt-7 sm:text-[0.85rem]`}
        >
          {event.date}
        </p>

        <h3
          className={`${display.className} mt-2 max-w-[18rem] text-[1.15rem] font-black leading-tight sm:text-[1.35rem] md:text-[1.5rem]`}
        >
          <a href={event.href} className="hover:underline">
            {event.title}
          </a>
        </h3>

        <div className="relative mt-4 max-w-[18rem] sm:max-w-[19rem]">
          <p
            className={`${body.className} px-4 text-[0.8rem] leading-5 text-white/95 sm:text-[0.88rem] sm:leading-6`}
          >
            {event.summary}
          </p>
          <a
            href={event.href}
            aria-label={`Open ${event.title}`}
            className="absolute -right-2 top-1/2 -translate-y-1/2 text-white transition hover:text-[#00AFB9] sm:-right-5"
          >
            <Chevron dir="right" className="h-5 w-5" />
          </a>
        </div>

        <a
          href={event.href}
          className="mt-8 inline-block text-[1.05rem] font-extrabold tracking-[0.04em] sm:mt-9 sm:text-[1.15rem]"
        >
          <span className="border-b-[3px] border-white pb-0.5">LEARN MORE</span>
        </a>
      </div>
    </section>
  );
}

function Chevron({
  dir,
  className = "h-4 w-4",
}: {
  dir: "left" | "right";
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      {dir === "left" ? (
        <path
          d="M14.5 5.5 8 12l6.5 6.5"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M9.5 5.5 16 12l-6.5 6.5"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
