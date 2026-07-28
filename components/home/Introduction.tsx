import { ArrowLink } from "@/components/shared/ArrowLink";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Introduction() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          <div className="lg:col-span-7">
            <SectionHeading 
              number="01"
              subtitle="Who We Are"
              title="Commerce depends on movement."
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8 lg:pt-8">
            <p className="text-xl md:text-2xl font-medium leading-snug text-brand-charcoal">
              Behind every international trade is a complex chain of coordination — from origin port to final destination. Unique Trading Co approaches global freight forwarding with a practical, business-focused mindset.
            </p>
            
            <p className="text-base text-brand-charcoal/70 leading-relaxed max-w-md">
              Connecting India with the major economic hubs of China, Hong Kong, and Indonesia, we simplify cross-border logistics through clear communication and structured execution.
            </p>

            <div className="pt-4 border-t border-brand-charcoal/10">
              <ArrowLink href="/about">
                More About Us
              </ArrowLink>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
