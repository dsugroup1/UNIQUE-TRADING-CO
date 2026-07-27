"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-brand-charcoal text-brand-ivory p-12 lg:p-24 flex flex-col items-center justify-center text-center gap-6 border border-brand-charcoal/10">
        <h3 className="font-space-grotesk text-3xl font-bold uppercase tracking-tight">
          Requirement Received
        </h3>
        <p className="text-brand-ivory/70 max-w-lg">
          Thank you for providing the details. This is currently a frontend demonstration and your requirement has been logged locally.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="mt-8 px-8 py-4 bg-brand-rust text-brand-ivory font-space-grotesk text-xs font-bold uppercase tracking-widest transition-transform hover:-translate-y-1"
        >
          Submit Another Requirement
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-12 bg-brand-offwhite p-8 md:p-12 lg:p-16 border border-brand-charcoal/10">
      
      {/* 01 / Contact Details */}
      <div className="flex flex-col gap-8">
        <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust border-b border-brand-charcoal/10 pb-4">
          01 / Contact Information
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="fullName" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Full Name *
            </label>
            <input type="text" id="fullName" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="companyName" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Company Name
            </label>
            <input type="text" id="companyName" className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Phone Number *
            </label>
            <input type="tel" id="phone" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Email Address *
            </label>
            <input type="email" id="email" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
        </div>
      </div>

      {/* 02 / Requirement Details */}
      <div className="flex flex-col gap-8">
        <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust border-b border-brand-charcoal/10 pb-4">
          02 / Movement Details
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="requirementType" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Requirement Type *
          </label>
          <select id="requirementType" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors appearance-none rounded-none">
            <option value="">Select requirement type</option>
            <option value="Trading Requirement">Trading Requirement</option>
            <option value="Goods Movement">Goods Movement</option>
            <option value="Transportation">Transportation</option>
            <option value="Distribution">Distribution</option>
            <option value="Supply Chain">Supply Chain</option>
            <option value="B2B Logistics">B2B Logistics</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="pickup" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Pickup / Source Location *
            </label>
            <input type="text" id="pickup" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="destination" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Destination *
            </label>
            <input type="text" id="destination" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="typeOfGoods" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Type of Goods
            </label>
            <input type="text" id="typeOfGoods" className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="quantity" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Approx. Quantity
            </label>
            <input type="text" id="quantity" className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="weight" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Approx. Weight
            </label>
            <input type="text" id="weight" className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors" />
          </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="preferredDate" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Preferred Date
          </label>
          <input type="date" id="preferredDate" className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors font-sans" />
        </div>
      </div>

      {/* 03 / Additional Context */}
      <div className="flex flex-col gap-8">
        <div className="font-space-grotesk text-xs font-bold tracking-widest uppercase text-brand-rust border-b border-brand-charcoal/10 pb-4">
          03 / Additional Context
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="additionalRequirements" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Additional Requirements
          </label>
          <textarea id="additionalRequirements" rows={4} className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors resize-none placeholder:text-brand-charcoal/30" placeholder="Any specific handling instructions or conditions..."></textarea>
        </div>
      </div>

      <div className="mt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex items-center gap-4 bg-brand-charcoal text-brand-ivory px-8 py-4 font-space-grotesk text-sm font-bold uppercase tracking-widest transition-transform hover:bg-brand-rust disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto justify-center"
        >
          <span>{isSubmitting ? "Submitting..." : "Submit Requirement"}</span>
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
        </button>
      </div>

    </form>
  );
}
