import type { Metadata } from "next";
import { bison, museo, popCulture } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visit Nairobi",
  description:
    "Plan your trip to Nairobi, the Green City in the Sun. Neighborhoods, festivals, dining, and experiences across the city.",
  icons: {
    icon: [
      {
        url: "/photos/logos/Nairobi Logo_Colour2.png",
        type: "image/png",
      },
    ],
    apple: "/photos/logos/Nairobi Logo_Colour2.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${museo.variable} ${bison.variable} ${popCulture.variable} h-full scroll-smooth antialiased`}
    >
      <body className={`${museo.className} flex min-h-full flex-col`}>{children}</body>
    </html>
  );
}
