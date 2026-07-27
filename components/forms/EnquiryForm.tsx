"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission to a future API endpoint
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form or show success state
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="bg-brand-charcoal text-brand-ivory p-12 lg:p-16 flex flex-col items-center justify-center text-center gap-6 border border-brand-charcoal/10">
        <h3 className="font-space-grotesk text-3xl font-bold uppercase tracking-tight">
          Requirement Received
        </h3>
        <p className="text-brand-ivory/70 max-w-md">
          Thank you for sharing your requirement. This system is currently in development and your message has been logged locally.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="mt-4 font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-rust hover:text-brand-ivory transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            required
            className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors"
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="companyName" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Company Name
          </label>
          <input
            type="text"
            id="companyName"
            className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors"
            placeholder="Your company"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            required
            className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors"
            placeholder="Contact number"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            required
            className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors"
            placeholder="Email address"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="requirementType" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
          Requirement Type *
        </label>
        <select
          id="requirementType"
          required
          className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal focus:border-brand-rust focus:outline-none transition-colors appearance-none"
        >
          <option value="">Select a requirement</option>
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
            Pickup / Source Location
          </label>
          <input
            type="text"
            id="pickup"
            className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors"
            placeholder="City or area"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="destination" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
            Delivery / Destination Location
          </label>
          <input
            type="text"
            id="destination"
            className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors"
            placeholder="City or area"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-space-grotesk text-xs font-bold uppercase tracking-widest text-brand-charcoal">
          Message / Requirement *
        </label>
        <textarea
          id="message"
          required
          rows={4}
          className="border-b border-brand-charcoal/20 bg-transparent py-4 text-brand-charcoal placeholder:text-brand-charcoal/30 focus:border-brand-rust focus:outline-none transition-colors resize-none"
          placeholder="Please provide details about what needs to move..."
        ></textarea>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex items-center gap-4 bg-brand-charcoal text-brand-ivory px-8 py-4 font-space-grotesk text-sm font-bold uppercase tracking-widest transition-transform hover:bg-brand-rust disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
        </button>
      </div>
    </form>
  );
}
