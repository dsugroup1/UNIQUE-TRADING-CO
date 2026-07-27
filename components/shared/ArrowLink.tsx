import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function ArrowLink({ href, children, className, dark = false }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-4 font-space-grotesk text-xs font-bold tracking-widest uppercase transition-colors",
        dark ? "text-brand-ivory hover:text-brand-rust" : "text-brand-charcoal hover:text-brand-rust",
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
    </Link>
  );
}
