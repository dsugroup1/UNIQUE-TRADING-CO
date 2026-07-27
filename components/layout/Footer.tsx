import Link from "next/link";
import { company } from "@/data/company";
import { navigation } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-brand-ivory pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-24">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <div className="font-space-grotesk text-3xl font-bold tracking-[0.1em] uppercase leading-none">
                UNIQUE<br />TRADING CO
              </div>
            </Link>
            <div className="text-xs font-medium tracking-widest uppercase text-brand-ivory/50">
              {company.address.city} / {company.address.country}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-ivory/50 mb-6">
              Navigation
            </h3>
            <ul className="flex flex-col gap-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className="text-sm transition-colors hover:text-brand-rust"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Enquiries & Legal Column */}
          <div>
            <h3 className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-ivory/50 mb-6">
              Enquiries
            </h3>
            <ul className="flex flex-col gap-4 mb-12">
              <li>
                <Link href="/request-quote" className="text-sm transition-colors hover:text-brand-rust">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm transition-colors hover:text-brand-rust">
                  Send an Enquiry
                </Link>
              </li>
            </ul>

            <h3 className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-ivory/50 mb-6">
              Legal
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <Link href="/privacy" className="text-sm transition-colors hover:text-brand-rust">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm transition-colors hover:text-brand-rust">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Column */}
          <div>
            <h3 className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-ivory/50 mb-6">
              Office
            </h3>
            <address className="not-italic text-sm leading-relaxed text-brand-ivory/80">
              {company.address.line1}<br />
              {company.address.line2}<br />
              {company.address.city} - {company.address.postalCode}<br />
              {company.address.country}
            </address>
            <div className="mt-6">
              <Link
                href="/contact"
                className="text-xs font-bold tracking-widest uppercase text-brand-rust hover:text-brand-ivory transition-colors"
              >
                Get Directions →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-brand-ivory/40">
          <p>© {currentYear} {company.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="uppercase tracking-widest">Trade</span>
            <span>•</span>
            <span className="uppercase tracking-widest">Move</span>
            <span>•</span>
            <span className="uppercase tracking-widest">Distribute</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
