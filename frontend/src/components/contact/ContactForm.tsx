import ConsultationForm from "@/components/booking/ConsultationForm";

export default function ContactForm() {
  return (
    <div
      id="consultation-form"
      className="h-full border border-[#E2E7F0] bg-white p-6 sm:p-8 lg:p-10"
    >
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8963E]">
          Send An Enquiry
        </span>

        <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
          How Can We Help You?
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#5B6B7F]">
          Share a few details about your legal matter and preferred consultation
          date. Our team will review your request and get in touch with you.
        </p>
      </div>

      <ConsultationForm />
    </div>
  );
}
