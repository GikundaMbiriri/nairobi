import Image from "next/image";

type Tile = {
  id: string;
  href: string;
  src: string;
  alt: string;
  label: string;
  area: string;
  objectPosition?: string;
};

const tiles: Tile[] = [
  {
    id: "partner-directory",
    href: "#partner-directory",
    src: "/photos/image_cd3dd8fb.jpg",
    alt: "Friends laughing on a Nairobi rooftop overlooking the city skyline",
    label: "PARTNER DIRECTORY",
    area: "directory",
    objectPosition: "center 30%",
  },
  {
    id: "advertise-tile",
    href: "#advertise",
    src: "/photos/Brew_Line_Tours_Group_Cheers.jpeg",
    alt: "Hands raising drinks in a toast at a lively table",
    label: "ADVERTISE WITH\nVISIT NAIROBI",
    area: "advertise",
    objectPosition: "center 40%",
  },
  {
    id: "partner-services",
    href: "#partner-services",
    src: "/photos/bookings@ovdash.com-DSC09851.jpeg",
    alt: "Guests celebrating around a restaurant table in a busy dining room",
    label: "PARTNER SERVICES",
    area: "services",
    objectPosition: "center 35%",
  },
  {
    id: "partner-resources-guide",
    href: "#partner-resources-guide",
    src: "/photos/JW.jpeg",
    alt: "Luxury hotel suite with floor-to-ceiling windows overlooking the city",
    label: "PARTNER RESOURCES",
    area: "resources",
    objectPosition: "center 45%",
  },
  {
    id: "matatu-experience",
    href: "#matatu-experience",
    src: "/photos/image_5aeb03ea.jpg",
    alt: "Friends posing in front of a colorful Nairobi matatu and lion mural",
    label: "MATATU EXPERIENCE",
    area: "matatu",
    objectPosition: "center 40%",
  },
];

export function PartnerResources() {
  return (
    <section
      id="partner-resources"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-12 sm:px-[8vw] sm:pb-20 sm:pt-14 md:pt-16"
    >
      <h2 className="font-display mb-8 text-center text-[clamp(1.65rem,3.5vw,2.35rem)] tracking-[0.06em] text-black sm:mb-10">
        PARTNER RESOURCES
      </h2>

      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-6 sm:grid-rows-[1fr_1fr_1.05fr] sm:gap-[14px] sm:min-h-[clamp(36rem,68vw,52rem)]">
        {tiles.map((tile) => (
          <a
            key={tile.area}
            id={tile.id}
            href={tile.href}
            className={`group relative isolate min-h-[11rem] scroll-mt-24 overflow-hidden sm:min-h-0 ${areaClass(tile.area)}`}
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes={
                tile.area === "resources"
                  ? "(max-width: 639px) 100vw, 66vw"
                  : tile.area === "services"
                    ? "(max-width: 639px) 100vw, 50vw"
                    : "(max-width: 639px) 100vw, 34vw"
              }
              quality={90}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              style={
                tile.objectPosition
                  ? { objectPosition: tile.objectPosition }
                  : undefined
              }
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
            />
            <span className="font-display absolute bottom-3 left-3 z-10 max-w-[92%] whitespace-pre-line text-left text-[1.35rem] leading-[0.95] tracking-[0.04em] text-white sm:bottom-4 sm:left-4 sm:text-[1.55rem] md:text-[1.8rem]">
              {tile.label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function areaClass(area: string) {
  switch (area) {
    case "directory":
      return "sm:[grid-area:1/1/2/4]";
    case "advertise":
      return "sm:[grid-area:2/1/3/4]";
    case "services":
      return "sm:[grid-area:1/4/3/7]";
    case "resources":
      return "sm:[grid-area:3/1/4/5]";
    case "matatu":
      return "sm:[grid-area:3/5/4/7]";
    default:
      return "";
  }
}
