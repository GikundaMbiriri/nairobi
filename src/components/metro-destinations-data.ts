export type MetroDestination = {
  id: string;
  name: string;
  blurb: string;
  href: string;
  src: string;
  alt: string;
  position: [number, number];
  objectPosition?: string;
};

/** Nairobi metro destinations with map pins (lat, lng). */
export const metroDestinations: MetroDestination[] = [
  {
    id: "cbd",
    name: "Nairobi CBD",
    blurb:
      "Up-and-coming restaurants, a vibrant entrepreneurial spirit, new hotels, scenic urban parks, public transit, bike lanes…",
    href: "#destinations-cbd",
    src: "/photos/DETROIT-SKYLINE_AMI-NICOLE-ACRONYM.jpeg",
    alt: "Dense downtown skyline with modern towers under a bright sky",
    position: [-1.286389, 36.817223],
  },
  {
    id: "westlands",
    name: "Westlands",
    blurb:
      "Polished hotels, rooftop pools, nightlife, and leafy avenues — Nairobi’s business-meets-leisure hub north of the CBD.",
    href: "#destinations-westlands",
    src: "/photos/Hyatt.jpg",
    alt: "Rooftop infinity pool overlooking a green Nairobi neighborhood",
    position: [-1.2673, 36.811],
    objectPosition: "center 40%",
  },
  {
    id: "karen",
    name: "Karen",
    blurb:
      "Quiet gardens, museum walks, and weekend escapes at the foot of the Ngong Hills — Nairobi’s green southern edge.",
    href: "#destinations-karen",
    src: "/photos/wsi-imageoptim-campus-martius-diverse-crowd.jpeg",
    alt: "People gathering in a sunlit outdoor plaza with trees and city buildings",
    position: [-1.3197, 36.7114],
  },
  {
    id: "langata",
    name: "Langata",
    blurb:
      "Gateway to Nairobi National Park, giraffe encounters, and open skies — where the city meets the savanna.",
    href: "#destinations-langata",
    src: "/photos/image_8fb03ac4.jpg",
    alt: "Lion walking the savanna with the Nairobi skyline in the distance",
    position: [-1.35, 36.78],
    objectPosition: "center 45%",
  },
];

/** Geographic center of Nairobi for the default map view. */
export const NAIROBI_CENTER: [number, number] = [-1.286389, 36.817223];
