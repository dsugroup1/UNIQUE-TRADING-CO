import Image from "next/image";
import { ArrowLink } from "@/components/shared/ArrowLink";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-24 lg:pt-32 pb-12 flex flex-col justify-center">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col gap-8 z-10 order-2 lg:order-1">
            <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust">
              GLOBAL LOGISTICS / AIR & SEA FREIGHT / CUSTOMS
            </div>
            
            <div className="flex flex-col gap-4 text-reveal">
              <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-brand-charcoal">
                Global Freight<br />
                In Motion.
              </h1>
              <h2 className="font-space-grotesk text-lg md:text-xl font-bold uppercase tracking-widest text-brand-charcoal/70 mt-4">
                CONNECTING INDIA TO THE WORLD.<br />
                CHINA • HONG KONG • INDONESIA
              </h2>
            </div>
            
            <p className="max-w-md text-base text-brand-charcoal/80 leading-relaxed">
              Unique Trading Co is a premier international freight forwarder delivering seamless ocean and air logistics, bridging Indian businesses with critical markets across China, Hong Kong, and Indonesia.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
              <ArrowLink href="/services">
                Explore Our Services
              </ArrowLink>
              <ArrowLink href="/contact" className="text-brand-charcoal/50 hover:text-brand-charcoal">
                Send an Enquiry
              </ArrowLink>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative w-full aspect-square lg:aspect-[4/5] z-0 order-1 lg:order-2 clip-reveal">
            <div className="absolute inset-0 bg-brand-beige">
              <Image
                src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop"
                alt="Global container shipping port"
                fill
                className="object-cover mix-blend-multiply opacity-90 grayscale-[0.3]"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
            {/* Design Elements / Overlays */}
            <div className="absolute top-6 right-6 font-space-grotesk text-[10px] font-bold tracking-widest uppercase text-brand-ivory/90 border border-brand-ivory/30 px-3 py-1 bg-brand-charcoal/40 backdrop-blur-sm">
              UT / 001
            </div>
            
            <div className="absolute bottom-6 left-6 font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-ivory/90 mix-blend-overlay">
              <div className="w-12 h-[1px] bg-brand-ivory/50 mb-4"></div>
              GLOBAL<br />
              SEA FREIGHT / AIR CARGO / CUSTOMS
            </div>

            {/* Subtle grid texture overlay */}
            <div className="absolute inset-0 border-grid opacity-30 pointer-events-none"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
