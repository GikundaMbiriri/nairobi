import Image from "next/image";
import { Bebas_Neue } from "next/font/google";

const labelFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

type Category = {
  href: string;
  src: string;
  alt: string;
  label: string;
  area: string;
  objectPosition?: string;
};

const categories: Category[] = [
  {
    href: "#food-drink",
    src: "/photos/category-food-drink-v2.png",
    alt: "Chef flambéing a pan in a professional kitchen",
    label: "Food & Drink",
    area: "food",
  },
  {
    href: "#sports",
    src: "/photos/category-sports-v2.png",
    alt: "Crowd cheering at a sporting event with Kenyan flags",
    label: "Sports",
    area: "sports",
  },
  {
    href: "#shopping",
    src: "/photos/woodward-avenue-shopping.jpeg",
    alt: "Two friends walking with shopping bags past a boutique",
    label: "Shopping",
    area: "shopping",
    objectPosition: "center 20%",
  },
  {
    href: "#things-to-do",
    src: "/photos/The-Yard-at-Corktown-27.jpeg",
    alt: "Friends playing an outdoor lawn game with oversized cups",
    label: "Things to Do in Nairobi",
    area: "things",
  },
  {
    href: "#arts-culture",
    src: "/photos/sacole@umich.edu-sara_srinivasan_dec2025-64-of-86.jpeg",
    alt: "Visitors inside a grand mural-lined museum atrium",
    label: "Arts & Culture",
    area: "arts",
  },
  {
    href: "#annual-events",
    src: "/photos/Detroit_Fireworks_Photo_courtesy.jpeg",
    alt: "Fireworks bursting over the city skyline at night",
    label: "Annual Events",
    area: "events",
  },
];

export function CategoryMosaic() {
  return (
    <section
      id="categories"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-2 sm:px-[8vw] sm:pb-20 sm:pt-4"
    >
      <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:grid-rows-[0.85fr_0.85fr_1fr_1fr] sm:gap-4 sm:min-h-[clamp(34rem,62vw,46rem)]">
        {categories.map((cat) => (
          <a
            key={cat.area}
            href={cat.href}
            className={`group relative isolate min-h-[10.5rem] overflow-hidden sm:min-h-0 ${areaClass(cat.area)}`}
          >
            <Image
              src={cat.src}
              alt={cat.alt}
              fill
              sizes={
                cat.area === "food" ||
                cat.area === "shopping" ||
                cat.area === "arts"
                  ? "(max-width: 639px) 100vw, 34vw"
                  : "(max-width: 639px) 100vw, 66vw"
              }
              quality={90}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              style={
                cat.objectPosition
                  ? { objectPosition: cat.objectPosition }
                  : undefined
              }
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
            />
            <span
              className={`${labelFont.className} absolute bottom-3 left-3 z-10 max-w-[90%] text-left text-[1.4rem] leading-none tracking-[0.04em] text-white sm:bottom-4 sm:left-4 sm:text-[1.7rem] md:text-[1.95rem]`}
            >
              {cat.label.toUpperCase()}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function areaClass(area: string) {
  switch (area) {
    case "food":
      return "sm:[grid-area:1/1/2/2]";
    case "sports":
      return "sm:[grid-area:1/2/3/3]";
    case "shopping":
      return "sm:[grid-area:2/1/3/2]";
    case "things":
      return "sm:[grid-area:3/2/4/3]";
    case "arts":
      return "sm:[grid-area:3/1/5/2]";
    case "events":
      return "sm:[grid-area:4/2/5/3]";
    default:
      return "";
  }
}
