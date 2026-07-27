import { industries } from "@/data/industries";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function IndustriesPreview() {
  return (
    <section className="py-24 lg:py-32 bg-brand-charcoal text-brand-ivory border-t border-brand-ivory/10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-20">
          <SectionHeading 
            number="04"
            subtitle="Business Sectors"
            title="Movement Across Commercial Sectors."
            className="text-brand-ivory"
          />
          <p className="text-brand-ivory/60 mt-8 max-w-xl text-base leading-relaxed">
            Trading, transportation and distribution requirements can arise across a wide range of business sectors.
          </p>
        </div>

        {/* Large Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-brand-ivory/10">
          {industries.map((industry) => (
            <div 
              key={industry.id} 
              className="group border-r border-b border-brand-ivory/10 p-8 md:p-12 relative overflow-hidden bg-brand-charcoal hover:bg-brand-ivory/5 transition-colors duration-500 min-h-[200px] flex flex-col justify-between"
            >
              <div className="font-space-grotesk text-sm font-bold tracking-widest text-brand-rust">
                {industry.id}
              </div>
              <h3 className="font-space-grotesk text-2xl md:text-3xl font-bold uppercase tracking-tight relative z-10 group-hover:translate-x-2 transition-transform duration-300">
                {industry.name}
              </h3>
              
              {/* Subtle hover texture */}
              <div className="absolute inset-0 border-grid opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
