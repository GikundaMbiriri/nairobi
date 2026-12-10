import { AdvertiseBanner } from "@/components/advertise-banner";
import { AfconFeature } from "@/components/afcon-feature";
import { CategoryMosaic } from "@/components/category-mosaic";
import { DiningFeature } from "@/components/dining-feature";
import { ExploreLocal } from "@/components/explore-local";
import { FeaturedVenues } from "@/components/featured-venues";
import { NewsTicker } from "@/components/news-ticker";
import { MetroDestinations } from "@/components/metro-destinations";
import { MovesWithYou } from "@/components/moves-with-you";
import { NightlifeFeature } from "@/components/nightlife-feature";
import { PlanMeeting } from "@/components/plan-meeting";
import { SeeNairobi } from "@/components/see-nairobi";
import { ShoppingFeature } from "@/components/shopping-feature";
import { SiteFooter } from "@/components/site-footer";
import { StartPlanning } from "@/components/start-planning";
import { TripPlanning } from "@/components/trip-planning";
import { UpcomingEvents } from "@/components/upcoming-events";
import { VisitHero } from "@/components/visit-hero";
import { WeekendGuide } from "@/components/weekend-guide";
import { WhatsHappening } from "@/components/whats-happening";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-[#0B1E4A] font-sans">
      <VisitHero />
      <NewsTicker />
      <DiningFeature />
      <ShoppingFeature />
      <AfconFeature />
      <SeeNairobi />
      <ExploreLocal />
      <FeaturedVenues />
      <WeekendGuide />
      <AdvertiseBanner />
      <WhatsHappening />
      <TripPlanning />
      <CategoryMosaic />
      <NightlifeFeature />
      <UpcomingEvents />
      <PlanMeeting />
      <MovesWithYou />
      <MetroDestinations />
      <StartPlanning />
      <SiteFooter />
    </main>
  );
}
