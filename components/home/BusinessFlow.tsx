import { SectionHeading } from "@/components/shared/SectionHeading";

export function BusinessFlow() {
  const steps = [
    {
      id: "01",
      title: "UNDERSTAND",
      description: "Start with the business requirement — what needs to move, where and under what considerations.",
    },
    {
      id: "02",
      title: "PLAN",
      description: "Review the movement and coordination requirements.",
    },
    {
      id: "03",
      title: "COORDINATE",
      description: "Organize the relevant logistics and distribution process.",
    },
    {
      id: "04",
      title: "MOVE",
      description: "Support the movement toward the required destination.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-brand-offwhite">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-20">
          <SectionHeading 
            number="03"
            subtitle="How It Moves"
            title="From requirement to destination."
          />
        </div>

        <div className="relative">
          {/* Desktop Visual Line */}
          <div className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-[1px] bg-brand-charcoal/20 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-start group">
                <div className="bg-brand-offwhite pr-6 lg:pr-8 mb-8 lg:mb-12">
                  <div className="w-12 h-12 flex items-center justify-center border border-brand-charcoal/20 font-space-grotesk text-sm font-bold tracking-widest text-brand-charcoal group-hover:bg-brand-rust group-hover:text-brand-ivory group-hover:border-brand-rust transition-colors">
                    {step.id}
                  </div>
                </div>
                
                <h3 className="font-space-grotesk text-2xl font-bold uppercase tracking-tight mb-4 text-brand-charcoal">
                  {step.title}
                </h3>
                
                <p className="text-brand-charcoal/70 leading-relaxed text-sm">
                  {step.description}
                </p>

                {/* Mobile/Tablet Arrow Connector */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block lg:hidden w-[1px] h-12 bg-brand-charcoal/20 mt-8 ml-6"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
