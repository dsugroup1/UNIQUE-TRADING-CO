import Link from "next/link";
import { company } from "@/data/company";

export const metadata = {
  title: "Privacy Policy | Unique Trading Co",
  description: "Privacy Policy for Unique Trading Co website.",
};

export default function PrivacyPage() {
  return (
    <section className="pt-32 lg:pt-48 pb-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust mb-8">
          LEGAL
        </div>
        <h1 className="font-space-grotesk text-4xl md:text-5xl font-bold uppercase tracking-tight text-brand-charcoal mb-12">
          Privacy Policy
        </h1>

        <div className="prose prose-brand max-w-none text-brand-charcoal/80 leading-relaxed text-sm md:text-base flex flex-col gap-8">
          <p>
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              1. Information We Collect
            </h2>
            <p>
              When you use our website, we may collect information that you voluntarily provide to us when you submit an enquiry, request a quote, or communicate with us. This information may include your name, company name, phone number, email address, and details regarding your trading, logistics, or distribution requirements.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 flex flex-col gap-2">
              <li>Understand and evaluate your requirements for commercial movement or coordination.</li>
              <li>Respond to your enquiries and provide quotes or relevant business information.</li>
              <li>Improve our website, communication processes, and business operations.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              3. Information Protection
            </h2>
            <p>
              We implement reasonable organizational and technical measures designed to protect the information you submit. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              4. Cookies and Analytics
            </h2>
            <p>
              Our website may use basic cookies or similar technologies to ensure functional operation and analyze general website traffic patterns. These tools do not personally identify you but help us understand how our website is being used.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              5. Third-Party Services
            </h2>
            <p>
              We do not sell your personal information. We may share information with trusted third-party service providers who assist us in operating our website or conducting our business, provided those parties agree to keep this information confidential.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              6. Contact Information
            </h2>
            <p>
              If you have any questions regarding this Privacy Policy or how your information is handled, please submit your query through our <Link href="/contact" className="text-brand-rust hover:underline">Contact page</Link> or visit our office at:
            </p>
            <address className="not-italic mt-4 p-6 bg-brand-offwhite border border-brand-charcoal/10">
              <strong className="block mb-2">{company.name}</strong>
              {company.address.line1}<br />
              {company.address.line2}<br />
              {company.address.city} - {company.address.postalCode}<br />
              {company.address.country}
            </address>
          </div>

        </div>
      </div>
    </section>
  );
}
