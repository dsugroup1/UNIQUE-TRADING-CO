import { QuoteForm } from "@/components/forms/QuoteForm";

export const metadata = {
  title: "Request a Quote | Unique Trading Co",
  description: "Tell us what needs to move. Request a quote for commercial trading, logistics coordination, goods movement and distribution support.",
};

export default function RequestQuotePage() {
  return (
    <>
      <section className="pt-32 lg:pt-48 pb-24 border-b border-brand-charcoal/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-8 max-w-4xl text-reveal">
            <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust">
              REQUEST / A QUOTE
            </div>
            <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-brand-charcoal">
              <div>Tell us</div>
              <div>what needs</div>
              <div className="text-brand-rust">to move.</div>
            </h1>
            <p className="text-xl md:text-2xl text-brand-charcoal/80 leading-snug font-medium mt-4 max-w-2xl">
              Provide the details of your requirement below. We will review the information to understand the movement and coordination needed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-charcoal">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <div className="lg:col-span-8 lg:col-start-3">
              <QuoteForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
