import Image from "next/image";
import { Roboto_Slab } from "next/font/google";

const titleFont = Roboto_Slab({
  weight: ["700"],
  subsets: ["latin"],
  display: "swap",
});

const stories = [
  {
    src: "/photos/08.jpeg",
    alt: "Festive wood-paneled hallway lined with Christmas trees and warm lights",
    title: "The Hunt is On: Explore the Rich Railway & Safari Heritage",
    body: "25 Stops Where Nairobi Grew from a Rail Depot to a Global Safari Capital. How Many Can You Find?",
  },
  {
    src: "/photos/GreektownNFLDay2-0510-1.jpeg",
    alt: "Crowded festive street lined with shops and event tents",
    title: "Discover the Magic of the Festive Season at the Karen Blixen Museum",
    body: "Christmas Markets and Candlelit Garden Walks at the Foot of the Ngong Hills",
  },
  {
    src: "/photos/frame_15501.jpeg",
    alt: "Kayaker paddling a calm river under autumn trees",
    title: "Westlands is Home to Nairobi\u2019s First \u201cSmart Street\u201d",
    body: "Woodvale Grove just got smarter, greener, and more walkable",
  },
  {
    src: "/photos/ext_1758147473.006939_lunarhaus@gmail.com-tour-054.jpeg",
    alt: "Colorful gift boxes in a turquoise carrier with sweets",
    title: "Trailblaze Nairobi: Hiking and Kayaking at Karura Forest",
    body: "Explore urban waterfalls, ancient caves, and lakeside paddling just minutes from the city",
  },
  {
    src: "/photos/bookings@ovdash.com-DSC09851.jpeg",
    alt: "Friends celebrating around a restaurant table",
    title: "Nairobi Gift Giving Guide",
    body: "Nairobi\u2019s Best Locally Made Gifts for Every Kind of Person",
  },
  {
    src: "/photos/sacole@umich.edu-sara_srinivasan_dec2025-64-of-86.jpeg",
    alt: "Grand atrium with murals and visitors walking through",
    title: "Discover Limuru & Tigoni: Tea Farm Dining, Rolling Hills, and More",
    body: "Kiambu Highlands Unlocked: Tea Estates, Dam Views, and Hidden Gems Just Outside Nairobi",
  },
];

export function WhatsHappening() {
  return (
    <section
      id="whats-happening"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-6 text-black sm:px-[8vw] sm:pb-20 sm:pt-8"
    >
      <h2 className="text-center text-[1.55rem] font-extrabold tracking-tight sm:text-[1.85rem] md:text-[2.05rem]">
        WHAT&apos;S HAPPENING?
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
        {stories.map((story) => (
          <article key={story.title} className="flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#ddd]">
              <Image
                src={story.src}
                alt={story.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 28vw"
                quality={90}
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col border border-black bg-[#F7F7F5] px-4 pb-0 pt-4 sm:px-5 sm:pt-5">
              <h3
                className={`${titleFont.className} text-[1.05rem] leading-[1.2] tracking-tight sm:text-[1.15rem]`}
              >
                {story.title}
              </h3>
              <p className="mt-3 text-[13px] leading-5 text-black/85 sm:text-sm sm:leading-6">
                {story.body}
              </p>
              <a
                href="#whats-happening"
                className="mt-5 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.16em] sm:mt-6 sm:text-xs"
              >
                LEARN MORE
                <ArrowRule />
              </a>
              <div className="mt-auto pt-5">
                <div className="h-[3px] w-full bg-black" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ArrowRule() {
  return (
    <svg viewBox="0 0 88 12" className="h-3 w-14 sm:w-16" fill="none" aria-hidden>
      <path d="M0 6h78" stroke="currentColor" strokeWidth="1.25" />
      <path d="M72 1.4 84 6 72 10.6" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
