
"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="h-full border border-[#E2E7F0] bg-white p-6 sm:p-8 lg:p-10">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8963E]">
          Send An Enquiry
        </span>

        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
          How Can We Help You?
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#5B6B7F]">
          Share a few details about your legal matter. Our team will review
          your enquiry and get in touch with you.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#0B1F3A]">
              Full Name *
            </label>
            <input
              required
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              className="h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-4 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#9AA7B8] focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#0B1F3A]">
              Phone / WhatsApp *
            </label>
            <input
              required
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              className="h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-4 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#9AA7B8] focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#0B1F3A]">
              Email Address *
            </label>
            <input
              required
              name="email"
              type="email"
              placeholder="Enter email address"
              className="h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-4 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#9AA7B8] focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-[#0B1F3A]">
              Matter Type *
            </label>
            <select
              required
              name="matterType"
              defaultValue=""
              className="h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-4 text-sm text-[#5B6B7F] outline-none transition focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
            >
              <option value="" disabled>
                Select matter type
              </option>
              <option value="Corporate">Corporate</option>
              <option value="Civil">Civil</option>
              <option value="Criminal">Criminal</option>
              <option value="Family">Family</option>
              <option value="Property">Property</option>
              <option value="Banking">Banking</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-semibold text-[#0B1F3A]">
              Describe Your Legal Matter *
            </label>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Briefly explain how we can assist you..."
              className="min-h-[140px] w-full resize-y border border-[#E2E7F0] bg-[#FAFBFD] px-4 py-3 text-sm leading-6 text-[#0B1F3A] outline-none transition placeholder:text-[#9AA7B8] focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
            />
          </div>
        </div>

        <label className="mt-5 flex items-start gap-3 text-xs leading-6 text-[#5B6B7F]">
          <input
            required
            name="consent"
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-[#B8963E]"
          />
          <span>
            I consent to the processing of my personal data for responding
            to this enquiry.
          </span>
        </label>

        <div className="mt-7 flex flex-col gap-4 border-t border-[#E2E7F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs text-[#7B899B]">
            <ShieldCheck size={17} className="shrink-0 text-[#B8963E]" />
            Your information will be treated confidentially.
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#0B1F3A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B3A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E]"
          >
            Send Enquiry
            <ArrowRight size={17} />
          </button>
        </div>

        {submitted && (
          <p role="status" className="mt-4 text-sm text-[#5B6B7F]">
            Demo only: your enquiry has not been sent. Backend integration is
            required to submit your enquiry.
          </p>
        )}
      </form>
    </div>
  );
}
