"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsError(false);
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "f2379081-3082-4aff-a87f-4a471394d960");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        setIsSuccess(true);
        e.currentTarget.reset();
      } else {
        setIsError(true);
      }
    } catch (error) {
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-brand-charcoal text-brand-ivory p-12 lg:p-24 flex flex-col items-center justify-center text-center gap-6 border border-brand-charcoal/10">
        <h3 className="font-space-grotesk text-3xl font-bold uppercase tracking-tight">
          Requirement Received
        </h3>
        <p className="text-brand-ivory/70 max-w-lg">
          Thank you for providing the details. We have received your requirement and will get back to you shortly.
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
      
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="fullName" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Full Name *
            </label>
            <input type="text" id="fullName" name="name" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors placeholder:text-brand-charcoal/30" placeholder="Your name" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
                Email Address *
              </label>
              <input type="email" id="email" name="email" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors placeholder:text-brand-charcoal/30" placeholder="Email address" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
                Phone Number *
              </label>
              <input type="tel" id="phone" name="phone" required className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors placeholder:text-brand-charcoal/30" placeholder="Contact number" />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
              Message / Requirement *
            </label>
            <textarea id="message" name="message" required rows={4} className="border-b border-brand-charcoal/20 bg-transparent py-4 focus:border-brand-rust focus:outline-none transition-colors resize-none placeholder:text-brand-charcoal/30" placeholder="Please provide details about what needs to move..."></textarea>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {isError && (
          <div className="text-red-600 font-space-grotesk text-sm font-medium text-center md:text-left">
            Something went wrong. Please try again later.
          </div>
        )}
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
