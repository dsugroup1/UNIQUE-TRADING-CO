import Image from "next/image";
import { ArrowLink } from "@/components/shared/ArrowLink";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Services | Unique Trading Co",
  description: "Solutions for commercial movement, trading requirements, and logistics coordination.",
};

export default function ServicesPage() {
  const images = [
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop", // Trading Support
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop", // Goods Movement
    "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop", // Transportation
    "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop", // Distribution
    "https://images.unsplash.com/photo-1566847416390-32b005cb3827?q=80&w=2070&auto=format&fit=crop", // Supply Chain
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop", // B2B Logistics
  ];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-48 pb-24 bg-brand-charcoal text-brand-ivory">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-8 max-w-4xl text-reveal">
            <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust">
              SERVICES / UNIQUE TRADING CO
            </div>
            <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9]">
              <div>Solutions for</div>
              <div>Commercial Movement.</div>
            </h1>
            <p className="text-xl md:text-2xl text-brand-ivory/70 leading-snug font-medium mt-4">
              From trading requirements to transportation and distribution coordination, every movement begins with understanding what the business needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services List - Alternating Editorial Layout */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col gap-24 lg:gap-32">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={service.id}
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center group",
                )}
              >
                {/* Image Side */}
                <div className={cn(
                  "relative w-full aspect-[4/3] lg:aspect-[3/4] overflow-hidden",
                  isEven ? "lg:order-1" : "lg:order-2"
                )}>
                  <Image
                    src={images[index] || images[0]}
                    alt={service.title}
                    fill
                    className="object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 border border-brand-charcoal/10 pointer-events-none"></div>
                </div>

                {/* Content Side */}
                <div className={cn(
                  "flex flex-col gap-6",
                  isEven ? "lg:order-2" : "lg:order-1"
                )}>
                  <div className="font-space-grotesk text-sm font-bold tracking-widest text-brand-rust border-b border-brand-charcoal/10 pb-4 mb-4">
                    {service.id} /
                  </div>
                  
                  <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold uppercase tracking-tight text-brand-charcoal">
                    {service.title}
                  </h2>
                  
                  <p className="text-brand-charcoal/70 text-lg leading-relaxed max-w-lg mb-8">
                    {service.description}
                  </p>
                  
                  <ArrowLink href="/request-quote">
                    Request for this service
                  </ArrowLink>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-brand-charcoal/10 bg-brand-offwhite">
        <div className="container mx-auto px-6 max-w-7xl text-center flex flex-col items-center gap-8">
          <h2 className="font-space-grotesk text-3xl md:text-5xl font-bold uppercase tracking-tight text-brand-charcoal">
            Not sure which<br />service fits?
          </h2>
          <p className="text-brand-charcoal/70 text-base max-w-md">
            Share your requirement and provide the details needed to understand the movement.
          </p>
          <ArrowLink href="/contact" className="mt-4">
            Send an Enquiry
          </ArrowLink>
        </div>
      </section>
    </>
  );
}
