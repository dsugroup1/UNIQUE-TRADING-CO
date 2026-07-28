import { company } from "@/data/company";

export function DelhiSection() {
  return (
    <section className="py-24 lg:py-32 bg-brand-ivory relative overflow-hidden">
      
      {/* Subtle Map / Grid Background Texture */}
      <div className="absolute inset-0 border-grid opacity-50 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="flex flex-col gap-8 order-2 lg:order-1">
            <h2 className="font-space-grotesk text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.1] text-brand-charcoal text-reveal">
              <div>Connecting India</div>
              <div>To The East.</div>
            </h2>
            
            <p className="text-base text-brand-charcoal/80 leading-relaxed max-w-md">
              Unique Trading Co operates as a central node in international supply chains, placing our business within a global network shaped by cross-border trade, ocean freight, and strategic distribution.
            </p>
          </div>

          <div className="order-1 lg:order-2 flex justify-start lg:justify-end">
            {/* Map-inspired Label Design */}
            <div className="w-full max-w-md border border-brand-charcoal/20 bg-brand-offwhite p-8 md:p-12 relative shadow-sm">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-brand-charcoal -translate-x-[1px] -translate-y-[1px]"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-brand-charcoal translate-x-[1px] -translate-y-[1px]"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-brand-charcoal -translate-x-[1px] translate-y-[1px]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-brand-charcoal translate-x-[1px] translate-y-[1px]"></div>

              <div className="font-space-grotesk text-[10px] font-bold tracking-[0.2em] uppercase text-brand-charcoal/50 mb-12">
                GLOBAL HEADQUARTERS /
              </div>

              <div className="flex flex-col gap-2 font-space-grotesk font-bold uppercase tracking-widest text-brand-charcoal">
                <div className="text-4xl md:text-5xl mb-2">{company.address.city}</div>
                <div className="text-2xl text-brand-rust mb-8">{company.address.postalCode}</div>
                
                <div className="text-xs leading-loose text-brand-charcoal/70">
                  {company.address.line1}<br />
                  {company.address.line2}<br />
                  {company.address.city}
                </div>
              </div>

              {/* Decorative Barcode-like element */}
              <div className="mt-12 flex gap-1 h-8 opacity-20">
                <div className="w-1 bg-brand-charcoal"></div>
                <div className="w-2 bg-brand-charcoal"></div>
                <div className="w-1 bg-brand-charcoal"></div>
                <div className="w-3 bg-brand-charcoal"></div>
                <div className="w-1 bg-brand-charcoal"></div>
                <div className="w-4 bg-brand-charcoal"></div>
                <div className="w-2 bg-brand-charcoal"></div>
                <div className="w-1 bg-brand-charcoal"></div>
                <div className="w-2 bg-brand-charcoal"></div>
                <div className="w-1 bg-brand-charcoal"></div>
                <div className="w-3 bg-brand-charcoal"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
