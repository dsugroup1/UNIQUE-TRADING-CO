interface SectionHeadingProps {
  number?: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ number, title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {number && subtitle && (
        <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust">
          {number} / {subtitle}
        </div>
      )}
      {!number && subtitle && (
        <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust">
          {subtitle}
        </div>
      )}
      <h2 className="font-space-grotesk text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[1.1] text-brand-charcoal text-reveal">
        <div>{title}</div>
      </h2>
    </div>
  );
}
