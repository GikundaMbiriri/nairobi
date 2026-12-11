import localFont from "next/font/local";

export const bison = localFont({
  src: "../../public/fonts/Bison-Bold(PersonalUse).ttf",
  variable: "--font-bison",
  weight: "700",
  display: "swap",
});

export const museo = localFont({
  src: [
    {
      path: "../../public/fonts/Museo_Slab_100.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/Museo_Slab_100italic.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/fonts/Museo_Slab_300.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Museo_Slab_300italic.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/Museo_Slab_500.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Museo_Slab_500italic.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/Museo_Slab_700.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Museo_Slab_700italic.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/Museo_Slab_900.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/Museo_Slab_900italic.otf",
      weight: "900",
      style: "italic",
    },
    {
      path: "../../public/fonts/Museo_Slab_1000.otf",
      weight: "1000",
      style: "normal",
    },
    {
      path: "../../public/fonts/Museo_Slab_1000italic.otf",
      weight: "1000",
      style: "italic",
    },
  ],
  variable: "--font-museo",
  display: "swap",
});

export const popCulture = localFont({
  src: "../../public/fonts/pop-culture.regular.otf",
  variable: "--font-pop-culture",
  weight: "400",
  display: "swap",
});
