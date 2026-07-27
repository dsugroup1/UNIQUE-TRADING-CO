import { Hero } from "@/components/home/Hero";
import { TradeStrip } from "@/components/home/TradeStrip";
import { Introduction } from "@/components/home/Introduction";
import { ImageDivider } from "@/components/shared/ImageDivider";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { BusinessFlow } from "@/components/home/BusinessFlow";
import { Principles } from "@/components/home/Principles";
import { DelhiSection } from "@/components/home/DelhiSection";
import { IndustriesPreview } from "@/components/home/IndustriesPreview";
import { BrandStatement } from "@/components/home/BrandStatement";
import { QuoteCTA } from "@/components/home/QuoteCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TradeStrip />
      <Introduction />
      <ImageDivider 
        label="FROM REQUIREMENT TO MOVEMENT." 
        imageSrc="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop"
        imageAlt="Top-down view of warehouse with palletized goods"
      />
      <ServicesShowcase />
      <BusinessFlow />
      <Principles />
      <DelhiSection />
      <IndustriesPreview />
      <BrandStatement />
      <QuoteCTA />
    </>
  );
}
