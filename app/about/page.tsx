import Image from "next/image";
import { ArrowLink } from "@/components/shared/ArrowLink";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata = {
  title: "About | Unique Trading Co",
  description: "Unique Trading Co is an international freight forwarder connecting India with key Asian markets including China, Hong Kong, and Indonesia.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 lg:pt-48 pb-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-8 max-w-4xl">
            <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust">
              ABOUT / UNIQUE TRADING CO
            </div>
            <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-brand-charcoal text-reveal">
              <div>Global trade is</div>
              <div>built on connections.</div>
            </h1>
            <p className="text-xl md:text-2xl text-brand-charcoal/80 leading-snug font-medium mt-4">
              Unique Trading Co is an international freight forwarder specializing in reliable ocean and air logistics, connecting Indian businesses with China, Hong Kong, and Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Large Hero Image */}
      <section className="px-6 mb-24 lg:mb-32 max-w-[1920px] mx-auto clip-reveal">
        <div className="relative w-full aspect-[21/9] min-h-[400px]">
          <Image
            src="https://images.unsplash.com/photo-1541628178121-6d7c71d0e14f?q=80&w=2070&auto=format&fit=crop"
            alt="International shipping and global freight"
            fill
            className="object-cover grayscale-[0.3]"
            priority
          />
          <div className="absolute inset-0 bg-brand-charcoal/20 mix-blend-multiply"></div>
        </div>
      </section>

      {/* 01 / Who We Are & 02 / Our Approach */}
      <section className="py-12 lg:py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            
            <div className="flex flex-col gap-8">
              <SectionHeading 
                number="01"
                subtitle="Who We Are"
                title="Forwarding With Purpose."
              />
              <p className="text-base text-brand-charcoal/80 leading-relaxed">
                Unique Trading Co operates as a reliable logistics partner for businesses navigating international trade. With a strong presence in India, we specialize in bridging supply chains with China, Hong Kong, and Indonesia. Our approach is built on practical logistics execution rather than complicated industry jargon.
              </p>
              <p className="text-base text-brand-charcoal/80 leading-relaxed">
                Whether organizing FCL/LCL ocean freight or coordinating express air cargo, we aim to deliver clarity, speed, and professional handling for every cross-border shipment.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              <SectionHeading 
                number="02"
                subtitle="Our Approach"
                title="Structured Execution."
              />
              <p className="text-base text-brand-charcoal/80 leading-relaxed">
                Every movement starts with understanding the requirement. From there, we plan the necessary steps, organize the logistics, and execute the delivery.
              </p>
              <ul className="flex flex-col gap-4 mt-4">
                <li className="flex items-start gap-4">
                  <div className="w-6 h-[1px] bg-brand-rust mt-3 shrink-0"></div>
                  <div>
                    <strong className="font-space-grotesk font-bold uppercase tracking-widest text-brand-charcoal block mb-1 text-sm">Understanding Requirements</strong>
                    <span className="text-brand-charcoal/70 text-sm">We listen to what needs to be moved and under what considerations.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-[1px] bg-brand-rust mt-3 shrink-0"></div>
                  <div>
                    <strong className="font-space-grotesk font-bold uppercase tracking-widest text-brand-charcoal block mb-1 text-sm">Planning & Coordination</strong>
                    <span className="text-brand-charcoal/70 text-sm">Developing a structured path for the goods to travel safely.</span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-6 h-[1px] bg-brand-rust mt-3 shrink-0"></div>
                  <div>
                    <strong className="font-space-grotesk font-bold uppercase tracking-widest text-brand-charcoal block mb-1 text-sm">Business Focus</strong>
                    <span className="text-brand-charcoal/70 text-sm">Always keeping the commercial impact and timing in mind.</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 03 / Mission & Vision */}
      <section className="py-24 lg:py-32 bg-brand-charcoal text-brand-ivory">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 border border-brand-ivory/10">
            
            <div className="p-12 lg:p-24 border-b md:border-b-0 md:border-r border-brand-ivory/10 flex flex-col justify-center">
              <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust mb-8">
                03 / Our Mission
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-space-grotesk font-bold uppercase tracking-tight leading-snug">
                &quot;To simplify international trade by providing reliable freight forwarding, customs clearance, and cross-border logistics.&quot;
              </p>
            </div>

            <div className="p-12 lg:p-24 flex flex-col justify-center">
              <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust mb-8">
                04 / Our Vision
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-space-grotesk font-bold uppercase tracking-tight leading-snug text-brand-ivory/70">
                &quot;To build seamless global supply chains through clarity, responsibility and consistent international coordination.&quot;
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Values Typography Layout */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust mb-16">
            Core Values
          </div>
          
          <div className="flex flex-col gap-6 lg:gap-8 font-space-grotesk text-4xl md:text-6xl lg:text-8xl font-bold uppercase tracking-tighter leading-none text-brand-charcoal/10 mix-blend-multiply cursor-default">
            <div className="hover:text-brand-charcoal transition-colors duration-500">Clarity</div>
            <div className="hover:text-brand-charcoal transition-colors duration-500">Responsibility</div>
            <div className="hover:text-brand-charcoal transition-colors duration-500">Reliability</div>
            <div className="hover:text-brand-charcoal transition-colors duration-500">Adaptability</div>
            <div className="hover:text-brand-charcoal transition-colors duration-500">Coordination</div>
            <div className="hover:text-brand-charcoal transition-colors duration-500 text-brand-rust/20 hover:text-brand-rust">Global Focus</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-brand-charcoal/10 bg-brand-offwhite">
        <div className="container mx-auto px-6 max-w-7xl flex flex-col items-center text-center gap-8">
          <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold uppercase tracking-tight">
            Ready to discuss<br />your requirements?
          </h2>
          <ArrowLink href="/contact">
            Send an Enquiry
          </ArrowLink>
        </div>
      </section>

    </>
  );
}
