export function TradeStrip() {
  const items = [
    "SEA FREIGHT",
    "AIR CARGO",
    "CHINA",
    "HONG KONG",
    "INDONESIA",
    "CUSTOMS CLEARANCE",
    "CROSS-BORDER",
  ];

  // Repeat items for seamless marquee
  const stripItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden border-y border-brand-charcoal/10 bg-brand-charcoal py-4 select-none">
      <div className="flex w-max animate-ticker">
        {stripItems.map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="font-space-grotesk text-sm font-bold tracking-[0.2em] uppercase text-brand-ivory/80 px-8 whitespace-nowrap">
              {item}
            </span>
            <span className="text-brand-rust/50 px-2">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
