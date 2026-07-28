import { industries } from "@/data/industries";
import { ArrowLink } from "@/components/shared/ArrowLink";

export const metadata = {
  title: "Trade Lanes & Logistics | Unique Trading Co",
  description: "International freight forwarding and supply chain solutions for global trade routes.",
};

export default function IndustriesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 lg:pt-48 pb-24 border-b border-brand-charcoal/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-8 max-w-4xl text-reveal">
            <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust">
              TRADE LANES & SECTORS / UNIQUE TRADING CO
            </div>
            <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-brand-charcoal">
              <div>Global Markets.</div>
              <div>Connected Logistics.</div>
            </h1>
            <p className="text-xl md:text-2xl text-brand-charcoal/80 leading-snug font-medium mt-4 max-w-2xl">
              Cross-border trade requires specialized knowledge of specific trade lanes, regional customs, and optimized cargo movement.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 bg-brand-charcoal text-brand-ivory">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-brand-ivory/10">
            {industries.map((industry) => (
              <div 
                key={industry.id}
                className="group border-r border-b border-brand-ivory/10 p-8 md:p-12 relative overflow-hidden bg-brand-charcoal min-h-[300px] flex flex-col justify-between hover:bg-brand-ivory/5 transition-colors duration-500"
              >
                <div className="font-space-grotesk text-sm font-bold tracking-widest text-brand-rust">
                  {industry.id}
                </div>
                
                <h2 className="font-space-grotesk text-3xl md:text-4xl font-bold uppercase tracking-tight relative z-10 group-hover:translate-x-2 transition-transform duration-300">
                  {industry.name}
                </h2>
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 border-l border-b border-brand-ivory/5 translate-x-12 -translate-y-12 rounded-bl-[100%]"></div>
                <div className="absolute inset-0 border-grid opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
            
            {/* CTA Block in Grid */}
            <div className="group border-r border-b border-brand-ivory/10 p-8 md:p-12 relative overflow-hidden bg-brand-rust min-h-[300px] flex flex-col justify-center gap-8 hover:bg-brand-rust/90 transition-colors duration-500 text-brand-ivory">
              <h3 className="font-space-grotesk text-3xl font-bold uppercase tracking-tight">
                Have a specific requirement?
              </h3>
              <ArrowLink href="/request-quote" dark>
                Request a Quote
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
