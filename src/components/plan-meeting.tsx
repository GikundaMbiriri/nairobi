import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const labelFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const tiles = [
  {
    href: "#why-nairobi",
    src: "/photos/DETROIT-SKYLINE_AMI-NICOLE-ACRONYM.jpeg",
    alt: "Aerial view of a dense downtown skyline under a clear blue sky",
    label: "Why Nairobi?",
    span: "wide",
  },
  {
    href: "#reunions",
    src: "/photos/family-reunion-picnic.jpeg",
    alt: "Family and friends gathered outdoors at a sunny park picnic",
    label: "Reunions",
    span: "narrow",
    objectPosition: "center 30%",
  },
  {
    href: "#safaris-tours",
    src: "/photos/image_8fb03ac4.jpg",
    alt: "Lion walking the savanna with the Nairobi skyline in the distance",
    label: "Safaris & Tours",
    span: "narrow",
    objectPosition: "center 40%",
  },
  {
    href: "#group-travel",
    src: "/photos/Brew_Line_Tours_Group_Cheers.jpeg",
    alt: "Friends raising glasses in a toast around a shared table",
    label: "Group Travel",
    span: "wide",
  },
] as const;

export function PlanMeeting() {
  return (
    <section
      id="plan-meeting"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-12 text-black sm:px-[8vw] sm:pb-20 sm:pt-14"
    >
      <h2 className="text-center text-[1.45rem] font-extrabold tracking-tight sm:text-[1.75rem] md:text-[2rem]">
        PLAN YOUR MEETING IN NAIROBI
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-[14px] sm:mt-10 sm:grid-cols-3 sm:gap-4 md:mt-12">
        {tiles.map((tile) => (
          <a
            key={tile.label}
            href={tile.href}
            className={`group relative isolate min-h-[11.5rem] overflow-hidden sm:min-h-[13.5rem] md:min-h-[15rem] ${
              tile.span === "wide" ? "sm:col-span-2" : "sm:col-span-1"
            }`}
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes={
                tile.span === "wide"
                  ? "(max-width: 639px) 100vw, 66vw"
                  : "(max-width: 639px) 100vw, 33vw"
              }
              quality={90}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              style={
                "objectPosition" in tile && tile.objectPosition
                  ? { objectPosition: tile.objectPosition }
                  : undefined
              }
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
            />
            <span
              className={`${labelFont.className} absolute bottom-3 left-3 z-10 text-[1.4rem] leading-none tracking-[0.04em] text-white sm:bottom-4 sm:left-4 sm:text-[1.7rem] md:text-[1.95rem]`}
            >
              {tile.label.toUpperCase()}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
