import Link from "next/link";
import { company } from "@/data/company";

export const metadata = {
  title: "Terms & Conditions | Unique Trading Co",
  description: "Terms and Conditions for Unique Trading Co website.",
};

export default function TermsPage() {
  return (
    <section className="pt-32 lg:pt-48 pb-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust mb-8">
          LEGAL
        </div>
        <h1 className="font-space-grotesk text-4xl md:text-5xl font-bold uppercase tracking-tight text-brand-charcoal mb-12">
          Terms & Conditions
        </h1>

        <div className="prose prose-brand max-w-none text-brand-charcoal/80 leading-relaxed text-sm md:text-base flex flex-col gap-8">
          <p>
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              1. Website Use
            </h2>
            <p>
              By accessing and using the {company.name} website, you accept and agree to be bound by these Terms and Conditions. The content provided on this website is for general informational purposes relating to our trading, logistics coordination, and distribution support services.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              2. Informational Purpose Only
            </h2>
            <p>
              The information regarding services, industries, and business processes on this website is intended to provide a general overview of our capabilities. It does not constitute a binding commercial trading contract, shipping contract, or guarantee of specific service levels unless explicitly agreed upon in a separate written commercial agreement.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              3. Intellectual Property
            </h2>
            <p>
              All content on this website, including but not limited to text, graphics, logos, and layout design, is the property of {company.name} or its content suppliers and is protected by relevant intellectual property laws. You may not reproduce, distribute, or use our content for commercial purposes without our express written permission.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              4. Accuracy Limitations
            </h2>
            <p>
              While we strive to keep the information on this website accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information contained on it.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              5. Third-Party Links
            </h2>
            <p>
              Our website may contain links to external websites that are not provided or maintained by us. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              6. Limitation of Liability
            </h2>
            <p>
              In no event will {company.name} be liable for any loss or damage including, without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              7. Changes to the Website
            </h2>
            <p>
              We reserve the right to modify or discontinue, temporarily or permanently, the website (or any part of it) with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the website.
            </p>
          </div>

          <div>
            <h2 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-charcoal mb-4">
              8. Contact Us
            </h2>
            <p>
              If you have any questions about these Terms & Conditions, please contact us via our <Link href="/contact" className="text-brand-rust hover:underline">Contact page</Link>.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
