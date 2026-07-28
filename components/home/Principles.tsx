

export function Principles() {
  const principles = [
    {
      title: "RELIABILITY",
      description: "Consistent and secure freight forwarding for time-sensitive cargo.",
    },
    {
      title: "GLOBAL REACH",
      description: "Strategic presence across India, China, Hong Kong, and Indonesia.",
    },
    {
      title: "COMPLIANCE",
      description: "Expert navigation of international customs and trade regulations.",
    },
    {
      title: "EFFICIENCY",
      description: "Optimized logistics routes to minimize transit times and costs.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-brand-dark text-brand-ivory border-y border-brand-ivory/10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="flex flex-col justify-center">
            <h2 className="font-space-grotesk text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[1.1] text-brand-ivory">
              The Way<br />
              We Approach<br />
              Business.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {principles.map((principle, index) => (
              <div key={index} className="flex flex-col gap-4">
                <div className="w-12 h-[1px] bg-brand-rust mb-2"></div>
                <h3 className="font-space-grotesk text-xl font-bold uppercase tracking-widest text-brand-ivory">
                  {principle.title}
                </h3>
                <p className="text-brand-ivory/60 text-sm leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
