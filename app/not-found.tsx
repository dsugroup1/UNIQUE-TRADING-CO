import { ArrowLink } from "@/components/shared/ArrowLink";

export const metadata = {
  title: "404 - Page Not Found | Unique Trading Co",
};

export default function NotFoundPage() {
  return (
    <section className="min-h-screen pt-32 lg:pt-48 pb-24 flex flex-col justify-center items-center text-center">
      <div className="container mx-auto px-6 max-w-2xl flex flex-col items-center gap-8">
        
        <div className="font-space-grotesk text-xs font-bold tracking-[0.2em] uppercase text-brand-rust border border-brand-rust/20 bg-brand-rust/5 px-4 py-2">
          404 / ROUTE ERROR
        </div>
        
        <h1 className="font-space-grotesk text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-[0.9] text-brand-charcoal text-reveal">
          <div>This delivery</div>
          <div>took a wrong turn.</div>
        </h1>
        
        <p className="text-lg text-brand-charcoal/70 leading-snug font-medium mt-4">
          The page you&apos;re looking for isn&apos;t available at this address.
        </p>

        <div className="mt-8 border-t border-brand-charcoal/10 pt-8">
          <ArrowLink href="/">
            Return Home
          </ArrowLink>
        </div>

      </div>
    </section>
  );
}
