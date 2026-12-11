import type { Metadata } from "next";
import { ApplicationIntro } from "@/components/application-intro";
import { ApplicationPackage } from "@/components/application-package";
import { ApplicationPageHero } from "@/components/application-page-hero";
import { PartnershipApplicationForm } from "@/components/partnership-application-form";
import { SiteFooter } from "@/components/site-footer";
import { StartPlanning } from "@/components/start-planning";

export const metadata: Metadata = {
  title: "Partnership Application | Visit Nairobi",
  description:
    "Apply to join Visit Nairobi's official tourism partner network. Connect your business to travelers, planners, and destination marketing across Nairobi.",
};

export default function PartnershipApplicationPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#F1F2F0]">
      <ApplicationPageHero />
      <ApplicationIntro />
      <ApplicationPackage />
      <PartnershipApplicationForm />
      <div className="bg-[#F1F2F0] pt-6 sm:pt-8">
        <StartPlanning />
      </div>
      <SiteFooter />
    </main>
  );
}
