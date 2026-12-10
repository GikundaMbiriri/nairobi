import Image from "next/image";

const venues = [
  {
    src: "/photos/JW.jpeg",
    alt: "Luxury hotel suite overlooking the Nairobi skyline",
    label: "JW Marriott Hotel Nairobi",
    title: "Elevated skyline luxury in Westlands",
  },
  {
    src: "/photos/Sarova Stanley.jpeg",
    alt: "Rooftop pool and dining terrace at dusk",
    label: "Sarova Stanley",
    title: "Reserve a historic downtown stay",
  },
  {
    src: "/photos/Ocean Sole.jpeg",
    alt: "Artisan with colorful sculptures made from recycled flip-flops",
    label: "Ocean Sole",
    title: "Sculptures & art made from flip-flops",
  },
  {
    src: "/photos/Blankets.jpeg",
    alt: "Crowd gathered at an outdoor festival",
    label: "Blankets & Wine",
    title: "Where legendary festivals are born",
  },
  {
    src: "/photos/Museum.jpg",
    alt: "Elephant exhibit inside Nairobi National Museum",
    label: "Nairobi National Museum",
    title: "Walk through the cradle of humankind",
  },
  {
    src: "/photos/Hyatt.jpg",
    alt: "Rooftop pool with lounge chairs and panoramic city views",
    label: "Hyatt House & Place Nairobi Westlands",
    title: "Polished city stay with panoramic views",
  },
];

export function FeaturedVenues() {
  return (
    <section
      id="featured-venues"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] py-12 text-black sm:px-[8vw] sm:py-14"
    >
      <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-[clamp(0.75rem,1.4vw,1.15rem)] sm:overflow-visible [&::-webkit-scrollbar]:hidden lg:gap-4">
        {venues.map((venue) => (
          <a
            key={venue.label}
            href={`#${venue.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            className="group w-[min(42vw,11.5rem)] shrink-0 sm:w-auto sm:min-w-0 sm:flex-1"
          >
            <div className="relative aspect-[5/3] overflow-hidden bg-[#ddd]">
              <Image
                src={venue.src}
                alt={venue.alt}
                fill
                sizes="(max-width: 640px) 42vw, 16vw"
                quality={90}
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-2.5 h-px w-full bg-[#12AFB9] sm:mt-3" />
            <p className="mt-2.5 text-[11px] italic leading-snug text-black/80 sm:mt-3 sm:text-xs">
              {venue.label}
            </p>
            <h3 className="mt-1.5 text-[11px] font-extrabold uppercase leading-[1.2] tracking-wide sm:text-[12px] md:text-[13px]">
              {venue.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}
