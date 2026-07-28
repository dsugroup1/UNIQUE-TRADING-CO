import { company } from "@/data/company";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Contact | Unique Trading Co",
  description: "Tell us about your international freight, customs, or cross-border trade requirement.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 lg:pt-48 pb-24 border-b border-brand-charcoal/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col gap-8 max-w-4xl text-reveal">
            <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust">
              CONTACT / UNIQUE TRADING CO
            </div>
            <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-brand-charcoal">
              <div>Start with</div>
              <div>your logistics needs.</div>
            </h1>
            <p className="text-xl md:text-2xl text-brand-charcoal/80 leading-snug font-medium mt-4 max-w-2xl">
              Tell us about your international freight, customs clearance, or cross-border distribution requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Form Section */}
            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>

            {/* Office Info Section */}
            <div className="lg:col-span-4 flex flex-col gap-12">
              <div>
                <h2 className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-rust mb-6">
                  Office Location
                </h2>
                <div className="font-space-grotesk text-xl font-bold uppercase tracking-tight text-brand-charcoal mb-4">
                  {company.name}
                </div>
                <address className="not-italic text-brand-charcoal/80 leading-loose text-sm mb-8">
                  {company.address.line1}<br />
                  {company.address.line2}<br />
                  {company.address.city} - {company.address.postalCode}<br />
                  {company.address.country}
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${company.address.line1}, ${company.address.city}, ${company.address.country}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-brand-rust hover:text-brand-charcoal transition-colors"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                </a>
              </div>
              
              <div className="p-8 bg-brand-offwhite border border-brand-charcoal/10">
                <h3 className="font-space-grotesk text-sm font-bold uppercase tracking-widest text-brand-charcoal mb-4">
                  Note
                </h3>
                <p className="text-brand-charcoal/70 text-sm leading-relaxed">
                  Please provide as much detail as possible in your message so we can understand the full scope of your required global shipment, including origin and destination ports.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
