"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const primaryLinks = [
  { label: "PLAN YOUR VISIT", href: "#trip-planning", chevron: true },
  { label: "THINGS TO DO", href: "#weekend", chevron: true },
  { label: "EXPLORE", href: "#explore-local", chevron: false },
  { label: "EVENTS", href: "#upcoming-events", chevron: true },
  { label: "DESTINATIONS", href: "#destinations", chevron: true },
  { label: "FOOD & DRINK", href: "#dining", chevron: false },
  { label: "WHERE TO STAY", href: "#trip-planning", chevron: false },
  { label: "NAIROBI EXPERIENCES", href: "#experiences", chevron: true },
] as const;

const secondaryLinks = [
  { label: "MEETINGS & CONVENTIONS", href: "#plan-meeting" },
  { label: "PARTNERSHIP", href: "/partnerships" },
  { label: "ABOUT NAIROBI", href: "#welcome" },
  { label: "VISITORS GUIDE", href: "#trip-planning" },
  { label: "SWAG SHOP", href: "#shopping" },
  { label: "GROUP TRAVEL", href: "#plan-meeting" },
] as const;

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function SiteMenu({ open, onClose }: SiteMenuProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0"
      style={{ zIndex: 2147483647 }}
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close menu backdrop"
        className="absolute inset-0 bg-black/35"
        onClick={onClose}
      />

      <div
        id="site-menu"
        className="absolute top-0 right-0 bottom-0 flex h-dvh w-full max-w-[22.5rem] flex-col overflow-hidden bg-[#F1F2F0] shadow-[-12px_0_32px_rgba(0,0,0,0.22)] sm:max-w-[24rem]"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="relative flex h-full min-h-0 flex-col px-8 py-6 sm:px-10 sm:py-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="absolute top-5 right-5 grid h-8 w-8 shrink-0 place-items-center bg-[#12AFB9] text-white transition hover:brightness-110 sm:top-6 sm:right-6 sm:h-9 sm:w-9"
          >
            <CloseIcon />
          </button>

          <div className="flex shrink-0 justify-center pt-1">
            <Image
              src="/photos/logos/Nairobi Logo_Colour1.png"
              alt="Visit Nairobi"
              width={1698}
              height={570}
              priority
              className="h-auto w-[10.5rem] sm:w-[12rem]"
            />
          </div>

          <nav
            aria-label="Primary"
            className="mt-6 flex min-h-0 flex-1 flex-col justify-between sm:mt-8"
          >
            <ul className="border-t border-[#0B1E4A]">
              {primaryLinks.map((link) => (
                <li key={link.label} className="border-b border-[#0B1E4A]">
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="font-display flex items-center justify-between py-[0.55rem] text-[clamp(1.05rem,2.4vh,1.45rem)] leading-none tracking-[0.02em] text-[#0B1E4A] transition hover:text-[#12AFB9] sm:py-2.5"
                  >
                    <span>{link.label}</span>
                    {link.chevron ? <Chevron /> : null}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-col gap-2 sm:mt-6 sm:gap-2.5">
              {secondaryLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="text-[11px] font-semibold tracking-[0.06em] text-[#12AFB9] transition hover:text-[#0B1E4A] sm:text-[12px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#trip-planning"
            onClick={onClose}
            className="font-display mt-5 shrink-0 self-center text-[clamp(1.05rem,2.4vh,1.45rem)] tracking-[0.02em] text-[#0B1E4A] transition hover:text-[#12AFB9] sm:mt-6"
          >
            PLAN YOUR TRIP
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 12 20" className="h-3.5 w-2.5" fill="none" aria-hidden>
      <path
        d="M2 2 10 10 2 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M6 6 18 18M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
