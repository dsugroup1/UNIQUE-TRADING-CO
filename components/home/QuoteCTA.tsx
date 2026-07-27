import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function QuoteCTA() {
  return (
    <section className="bg-brand-rust text-brand-offwhite">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left Side */}
        <div className="p-12 lg:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-brand-offwhite/20">
          <h2 className="font-space-grotesk text-5xl md:text-7xl font-bold uppercase tracking-tight leading-[0.9]">
            Have Goods<br />
            To Move?
          </h2>
        </div>

        {/* Right Side */}
        <div className="p-12 lg:p-24 flex flex-col justify-center gap-12 bg-brand-burgundy text-brand-offwhite">
          <p className="text-xl md:text-2xl font-medium leading-snug max-w-md">
            Share the details of your requirement and provide the information needed to understand the movement.
          </p>

          <div>
            <Link
              href="/request-quote"
              className="group inline-flex items-center gap-4 bg-brand-offwhite text-brand-burgundy px-8 py-4 font-space-grotesk text-sm font-bold uppercase tracking-widest transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
