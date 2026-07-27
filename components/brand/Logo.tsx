import Link from "next/link";
import { company } from "@/data/company";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`}>
      {/* Geometric Mark */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-current font-space-grotesk text-lg font-bold tracking-widest uppercase">
        {company.shortName.charAt(0)}
      </div>
      
      {/* Typography */}
      <div className="flex flex-col uppercase font-space-grotesk">
        <span className="text-[15px] font-bold leading-tight tracking-[0.1em]">
          UNIQUE
        </span>
        <span className="text-[11px] font-medium leading-none tracking-[0.15em] opacity-80">
          TRADING CO
        </span>
      </div>
    </Link>
  );
}
