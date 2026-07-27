"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ServicesShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-24 lg:py-32 bg-brand-charcoal text-brand-ivory">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="mb-20">
          <div className="flex flex-col gap-4 text-brand-ivory">
            <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust">
              02 / What We Do
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.1] text-reveal">
              <div>Commercial Solutions</div>
              <div>Built Around Movement.</div>
            </h2>
          </div>
        </div>

        {/* Desktop Table Layout */}
        <div className="hidden lg:block border-t border-brand-ivory/10">
          {services.map((service, index) => (
            <Link
              key={service.id}
              href="/services"
              className="group flex flex-col border-b border-brand-ivory/10 transition-all duration-500 hover:bg-brand-ivory/5"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-center justify-between py-10 px-8">
                <div className="flex items-center gap-16 w-1/2">
                  <span className="font-space-grotesk text-sm font-bold tracking-widest text-brand-ivory/40">
                    {service.id}
                  </span>
                  <h3 className="font-space-grotesk text-3xl font-bold uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-4">
                    {service.title}
                  </h3>
                </div>
                
                <div className="w-1/3 text-brand-ivory/60 transition-all duration-500 overflow-hidden">
                  <p className={cn(
                    "transition-all duration-500 ease-in-out",
                    hoveredIndex === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  )}>
                    {service.description}
                  </p>
                </div>

                <div className="w-12 flex justify-end text-brand-rust">
                  <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-45" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile Stacked Layout */}
        <div className="lg:hidden flex flex-col gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              href="/services"
              className="flex flex-col gap-4 border border-brand-ivory/10 p-6 bg-brand-ivory/5 group"
            >
              <div className="flex justify-between items-start">
                <span className="font-space-grotesk text-xs font-bold tracking-widest text-brand-rust">
                  {service.id}
                </span>
                <ArrowRight className="h-5 w-5 text-brand-ivory/40 transition-transform group-hover:text-brand-rust" />
              </div>
              <h3 className="font-space-grotesk text-xl font-bold uppercase tracking-tight">
                {service.title}
              </h3>
              <p className="text-brand-ivory/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
