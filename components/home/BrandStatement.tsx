import { ArrowRight } from "lucide-react";

export function BrandStatement() {
  return (
    <section className="py-32 lg:py-48 bg-brand-ivory relative overflow-hidden flex flex-col justify-center min-h-[80vh]">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex flex-col gap-8">
          <h2 className="font-space-grotesk text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter leading-[0.85] text-brand-charcoal text-reveal">
            <div>India.</div>
            <div>China.</div>
            <div>Hong Kong.</div>
            <div className="text-brand-rust">Indonesia.</div>
          </h2>
          
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-end justify-between mt-8">
            <p className="text-xl md:text-2xl text-brand-charcoal/80 leading-snug max-w-lg font-medium">
              Global trade requires seamless connectivity. We bridge the gap between Indian businesses and key Asian markets through reliable freight forwarding.
            </p>
            
            <div className="flex gap-4 text-brand-rust">
              <ArrowRight className="h-8 w-8 lg:h-12 lg:w-12 animate-pulse" />
              <ArrowRight className="h-8 w-8 lg:h-12 lg:w-12 animate-pulse delay-75 opacity-70" />
              <ArrowRight className="h-8 w-8 lg:h-12 lg:w-12 animate-pulse delay-150 opacity-40" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
