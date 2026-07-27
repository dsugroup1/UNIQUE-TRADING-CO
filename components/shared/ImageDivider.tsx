import Image from "next/image";

interface ImageDividerProps {
  label: string;
  imageSrc: string;
  imageAlt: string;
}

export function ImageDivider({ label, imageSrc, imageAlt }: ImageDividerProps) {
  return (
    <section className="relative w-full h-[50vh] min-h-[400px] clip-reveal">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover grayscale-[0.2]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-brand-charcoal/30 mix-blend-multiply"></div>
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="bg-brand-ivory px-6 py-4 border border-brand-charcoal/10 font-space-grotesk text-sm md:text-base font-bold tracking-widest uppercase text-brand-charcoal shadow-2xl">
          {label}
        </div>
      </div>
    </section>
  );
}
