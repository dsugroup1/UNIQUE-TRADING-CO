"use client";

import { useEffect } from "react";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { company } from "@/data/company";
import { ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex flex-col bg-brand-charcoal text-brand-ivory transition-transform duration-500 ease-in-out md:hidden",
        isOpen ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="flex items-center justify-between p-6 border-b border-brand-ivory/10">
        <div className="font-space-grotesk text-sm font-bold tracking-widest uppercase">
          {company.name}
        </div>
        <button
          onClick={onClose}
          className="p-2 -mr-2 transition-opacity hover:opacity-70"
          aria-label="Close menu"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-12">
        <nav className="flex flex-col gap-8">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="group flex items-baseline gap-4 text-3xl font-space-grotesk tracking-tight"
            >
              <span className="text-sm font-medium text-brand-ivory/40">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <span className="transition-transform group-hover:translate-x-2">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-16">
          <Link
            href="/request-quote"
            onClick={onClose}
            className="group flex items-center justify-between border-t border-brand-ivory/10 pt-8 font-space-grotesk text-xl uppercase tracking-wider text-brand-rust transition-colors hover:text-brand-ivory"
          >
            Request a Quote
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
      </div>

      <div className="p-6 border-t border-brand-ivory/10 text-xs font-medium uppercase tracking-widest text-brand-ivory/40">
        <div>{company.address.city}, {company.address.country}</div>
      </div>
    </div>
  );
}
