import type { Metadata } from "next";
import { PartnerPortal } from "@/components/partner-portal";
import { PartnerQuickLinks } from "@/components/partner-quick-links";
import { PartnerResources } from "@/components/partner-resources";
import { PartnershipAdvantage } from "@/components/partnership-advantage";
import { PartnershipApplication } from "@/components/partnership-application";
import { PartnershipPillars } from "@/components/partnership-pillars";
import { PartnershipsAdvertise } from "@/components/partnerships-advertise";
import { PartnershipsHero } from "@/components/partnerships-hero";
import { PartnershipsIntro } from "@/components/partnerships-intro";
import { PartnershipsNav } from "@/components/partnerships-nav";
import { PartnershipsQuote } from "@/components/partnerships-quote";
import { SiteFooter } from "@/components/site-footer";
import { StartPlanning } from "@/components/start-planning";

export const metadata: Metadata = {
  title: "Partnerships | Visit Nairobi",
  description:
    "Connect, collaborate, and grow with Visit Nairobi. Explore partnership applications, services, advertising, and the partner portal.",
};

export default function PartnershipsPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#F1F2F0]">
      <PartnershipsHero />
      <PartnershipsNav />
      <PartnershipsIntro />
      <PartnershipApplication />
      <PartnerPortal />
      <PartnershipsQuote />
      <PartnerResources />
      <PartnershipPillars />
      <PartnershipAdvantage />
      <PartnershipsAdvertise />
      <PartnerQuickLinks />
      <div className="bg-[#F1F2F0] pt-10 sm:pt-12 md:pt-14">
        <StartPlanning />
      </div>
      <div id="become-a-partner" className="sr-only" />
      <SiteFooter />
    </main>
  );
}
