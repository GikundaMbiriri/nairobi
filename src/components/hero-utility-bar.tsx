"use client";

import { useEffect, useState } from "react";
import { SiteMenu } from "@/components/site-menu";

const NAIROBI = { lat: -1.286389, lon: 36.817223 };

const iconButton =
  "grid h-10 w-10 place-items-center text-white transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white sm:h-12 sm:w-12";

export function HeroUtilityBar() {
  const [tempC, setTempC] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadTemp() {
      try {
        const url = new URL("https://api.open-meteo.com/v1/forecast");
        url.searchParams.set("latitude", String(NAIROBI.lat));
        url.searchParams.set("longitude", String(NAIROBI.lon));
        url.searchParams.set("current", "temperature_2m");
        url.searchParams.set("timezone", "Africa/Nairobi");

        const res = await fetch(url.toString());
        if (!res.ok) return;
        const data = (await res.json()) as {
          current?: { temperature_2m?: number };
        };
        const value = data.current?.temperature_2m;
        if (!cancelled && typeof value === "number") {
          setTempC(Math.round(value));
        }
      } catch {
        // Keep cloud-only if weather is unavailable.
      }
    }

    loadTemp();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <div className="flex shrink-0">
        <button type="button" className={`${iconButton} bg-black`} aria-label="Watch video">
          <PlayIcon />
        </button>

        <button
          type="button"
          className={`group relative ${iconButton} bg-[#2AD4E8]`}
          aria-label={
            tempC !== null ? `Nairobi ${tempC} degrees Celsius` : "Weather in Nairobi"
          }
          title={tempC !== null ? `Nairobi ${tempC}°C` : "Weather"}
        >
          <span className="transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0">
            <CloudIcon />
          </span>
          <span
            className="pointer-events-none absolute inset-0 grid place-items-center text-[13px] font-bold leading-none tracking-tight text-[#071428] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-[15px]"
            aria-hidden
          >
            {tempC !== null ? `${tempC}°` : "—°"}
          </span>
        </button>

        <button type="button" className={`${iconButton} bg-black`} aria-label="Trip guide">
          <GuideIcon />
        </button>
        <button type="button" className={`${iconButton} bg-[#071428]`} aria-label="Search">
          <SearchIcon />
        </button>
        <button
          type="button"
          className={`${iconButton} bg-[#E23A32]`}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen(true)}
        >
          <MenuIcon />
        </button>
      </div>

      <SiteMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
      <path d="M8.2 5.4v13.2L19 12 8.2 5.4z" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M7.2 18.2h9.7a3.7 3.7 0 0 0 .5-7.4 5.2 5.2 0 0 0-10-1.6 3.4 3.4 0 0 0-.2 9z" />
    </svg>
  );
}

function GuideIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden
    >
      <rect x="6" y="3.5" width="12" height="17" rx="1.4" />
      <path d="M9 8.2h6M9 12h6M9 15.8h4" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M15 15.2 19.2 19.4" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M5 7h14M5 12h14M5 17h14" strokeLinecap="round" />
    </svg>
  );
}
