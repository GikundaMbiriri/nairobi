import Image from "next/image";
import { Roboto_Slab } from "next/font/google";

const titleFont = Roboto_Slab({
  weight: ["700"],
  subsets: ["latin"],
  display: "swap",
});

const guides = [
  {
    src: "/photos/Girl-Bed-Shot-3.jpeg",
    alt: "Guest relaxing on a luxury hotel bed in a sunlit room",
    title: "30 Luxury Hotels in Nairobi",
    body: "You can live the good life in Nairobi with these luxury hotels, including Giraffe Manor and other iconic stays across the city.",
  },
  {
    src: "/photos/GreektownNFLDay2-0510-1.jpeg",
    alt: "Busy city street filled with visitors and storefronts",
    title: "72 Hours in Nairobi Itinerary for First Timers",
    body: "Nairobi is a city you can visit again and again and always find something new around every corner.",
  },
  {
    src: "/photos/frame_15501.jpeg",
    alt: "Traveler kayaking on a calm river through wooded scenery",
    title: "Fly vs SGR Train \u2013 Which is the Best Way to Visit Nairobi?",
    body: "A visit to Nairobi means epic wildlife safaris, vibrant city skylines, sizzling nyama choma, and rich culture.",
  },
  {
    src: "/photos/image_8fb03ac4.jpg",
    alt: "Lion walking the savanna with the Nairobi skyline in the distance",
    title: "Iconic Attractions You Must See in Nairobi",
    body: "Every city has its own flavor and certain places make it immediately recognizable to the world.",
    centered: true,
  },
];

export function TripPlanning() {
  return (
    <section
      id="trip-planning"
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-4 text-black sm:px-[8vw] sm:pb-20 sm:pt-6"
    >
      <h2 className="text-center text-[1.45rem] font-extrabold leading-tight tracking-tight sm:text-[1.75rem] md:text-[2rem]">
        YOUR TRIP PLANNING STARTS HERE
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
        {guides.map((guide) => (
          <article
            key={guide.title}
            className={`flex flex-col ${guide.centered ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.875rem)] lg:col-span-1 lg:col-start-2 lg:mx-0 lg:w-auto" : ""}`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#ddd]">
              <Image
                src={guide.src}
                alt={guide.alt}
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
                {guide.title}
              </h3>
              <p className="mt-3 text-[13px] leading-5 text-black/85 sm:text-sm sm:leading-6">
                {guide.body}
              </p>
              <a
                href="#trip-planning"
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
