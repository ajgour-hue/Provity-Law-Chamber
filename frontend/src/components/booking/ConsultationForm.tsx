"use client";

import { useId, useState, useSyncExternalStore } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { practiceAreas } from "@/data/practiceAreas";
import { siteConfig } from "@/data/site";

type ConsultationFormProps = {
  defaultPracticeArea?: string;
  compact?: boolean;
  onSuccess?: () => void;
};

type FormValues = {
  name: string;
  phone: string;
  email: string;
  practiceArea: string;
  preferredDate: string;
  message: string;
  consent: boolean;
};

type SubmissionResult = {
  referenceId: string;
  message: string;
  clientEmailStatus?: "sent" | "failed" | "skipped" | "pending";
  submittedEmail?: string;
};

const initialValues = (defaultPracticeArea = ""): FormValues => ({
  name: "",
  phone: "",
  email: "",
  practiceArea: defaultPracticeArea,
  preferredDate: "",
  message: "",
  consent: false,
});

function formatLocalToday(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const emptySubscribe = () => () => {};
const getServerDateSnapshot = () => "";

export default function ConsultationForm({
  defaultPracticeArea = "",
  compact = false,
}: ConsultationFormProps) {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(() =>
    initialValues(defaultPracticeArea)
  );
  const minDate = useSyncExternalStore(
    emptySubscribe,
    formatLocalToday,
    getServerDateSnapshot
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionResult | null>(null);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (errorMessage) {
      setErrorMessage(null);
    }
  }

  function validateClient(data: FormValues): Record<string, string> {
    const errors: Record<string, string> = {};

    if (data.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[+]?[\d\s\-()]{7,25}$/.test(data.phone.trim())) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!data.practiceArea.trim()) {
      errors.practiceArea = "Please select a practice area.";
    }
    if (!data.preferredDate) {
      errors.preferredDate = "Please select a preferred consultation date.";
    } else if (minDate && data.preferredDate < minDate) {
      errors.preferredDate = "Preferred date cannot be in the past.";
    }
    if (data.message.trim().length < 10) {
      errors.message =
        "Please briefly describe your legal matter (at least 10 characters).";
    }
    if (!data.consent) {
      errors.consent =
        "Please consent to data processing to submit your enquiry.";
    }

    return errors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    const validationErrors = validateClient(values);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setErrorMessage("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch(`${siteConfig.apiBaseUrl}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          practiceArea: values.practiceArea.trim(),
          preferredDate: values.preferredDate,
          message: values.message.trim(),
          consent: values.consent,
        }),
      });

      let payload: {
        success?: boolean;
        message?: string;
        errors?: Record<string, string>;
        data?: {
          referenceId?: string;
          notifications?: {
            firmEmail?: "sent" | "failed" | "skipped" | "pending";
            clientEmail?: "sent" | "failed" | "skipped" | "pending";
          };
        };
      } | null = null;

      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.success) {
        if (payload?.errors) {
          setFieldErrors(payload.errors);
        }
        setErrorMessage(
          payload?.message ||
            "We could not submit your consultation request. Please try again."
        );
        return;
      }

      setSuccess({
        referenceId: payload.data?.referenceId || "Submitted",
        message:
          payload.message ||
          "Your consultation request has been received. Our office will contact you shortly.",
        clientEmailStatus: payload.data?.notifications?.clientEmail,
        submittedEmail: values.email.trim(),
      });
      setValues(initialValues(defaultPracticeArea));
    } catch {
      setErrorMessage(
        "Unable to reach the consultation server. Please ensure the backend server is running and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputBase =
    "h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-4 text-sm text-[#0B1F3A] outline-none transition placeholder:text-[#9AA7B8] focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]";

  if (success) {
    return (
      <div
        role="status"
        className="border border-[#2E7D6B]/30 bg-[#2E7D6B]/5 p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#2E7D6B]/40 bg-white text-[#2E7D6B]">
            <CheckCircle2 size={22} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E7D6B]">
              Request Received
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A]">
              Consultation Request Saved
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#5B6B7F]">
              {success.message}
            </p>
            <p className="mt-4 inline-block border border-[#E2E7F0] bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A]">
              Reference ID:{" "}
              <span className="font-mono text-[#B8963E]">
                {success.referenceId}
              </span>
            </p>

            {success.clientEmailStatus === "sent" && success.submittedEmail && (
              <p className="mt-3 text-xs text-[#2E7D6B]">
                A confirmation email has been sent to {success.submittedEmail}.
              </p>
            )}
            {success.clientEmailStatus === "failed" && (
              <p className="mt-3 text-xs text-[#8C2F39]">
                Your enquiry is safely saved, though the confirmation email
                could not be delivered right now.
              </p>
            )}
            {success.clientEmailStatus === "skipped" && (
              <p className="mt-3 text-xs text-[#5B6B7F]">
                Your enquiry is safely saved. (Confirmation email delivery is
                not yet configured on the server.)
              </p>
            )}

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSuccess(null)}
                className="inline-flex min-h-11 items-center justify-center border border-[#0B1F3A] bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B3A6B]"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {errorMessage && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-[#8C2F39]/30 bg-[#8C2F39]/5 px-4 py-3.5 text-sm text-[#8C2F39]"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p className="leading-6">{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
          >
            Full Name *
          </label>
          <input
            id={`${formId}-name`}
            required
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Enter your full name"
            aria-invalid={Boolean(fieldErrors.name)}
            className={`${inputBase} ${fieldErrors.name ? "border-[#8C2F39]" : ""}`}
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-xs text-[#8C2F39]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
          >
            Phone / WhatsApp *
          </label>
          <input
            id={`${formId}-phone`}
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="Enter phone number"
            aria-invalid={Boolean(fieldErrors.phone)}
            className={`${inputBase} ${fieldErrors.phone ? "border-[#8C2F39]" : ""}`}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-[#8C2F39]">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
          >
            Email Address *
          </label>
          <input
            id={`${formId}-email`}
            required
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="Enter email address"
            aria-invalid={Boolean(fieldErrors.email)}
            className={`${inputBase} ${fieldErrors.email ? "border-[#8C2F39]" : ""}`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-[#8C2F39]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-practiceArea`}
            className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
          >
            Practice Area *
          </label>
          <select
            id={`${formId}-practiceArea`}
            required
            name="practiceArea"
            value={values.practiceArea}
            onChange={(e) => updateField("practiceArea", e.target.value)}
            aria-invalid={Boolean(fieldErrors.practiceArea)}
            className={`${inputBase} ${
              values.practiceArea ? "text-[#0B1F3A]" : "text-[#5B6B7F]"
            } ${fieldErrors.practiceArea ? "border-[#8C2F39]" : ""}`}
          >
            <option value="" disabled>
              Select practice area
            </option>
            {practiceAreas.map((area) => (
              <option key={area.slug} value={area.title}>
                {area.title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
          {fieldErrors.practiceArea && (
            <p className="mt-1.5 text-xs text-[#8C2F39]">
              {fieldErrors.practiceArea}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${formId}-preferredDate`}
            className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
          >
            Preferred Consultation Date *
          </label>
          <input
            id={`${formId}-preferredDate`}
            required
            name="preferredDate"
            type="date"
            min={minDate || undefined}
            value={values.preferredDate}
            onChange={(e) => updateField("preferredDate", e.target.value)}
            aria-invalid={Boolean(fieldErrors.preferredDate)}
            className={`${inputBase} ${
              fieldErrors.preferredDate ? "border-[#8C2F39]" : ""
            }`}
          />
          {fieldErrors.preferredDate && (
            <p className="mt-1.5 text-xs text-[#8C2F39]">
              {fieldErrors.preferredDate}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${formId}-message`}
            className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
          >
            Message *
          </label>
          <textarea
            id={`${formId}-message`}
            required
            name="message"
            rows={compact ? 4 : 5}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Briefly explain your legal requirement..."
            aria-invalid={Boolean(fieldErrors.message)}
            className={`${
              compact ? "min-h-[110px]" : "min-h-[140px]"
            } w-full resize-y border border-[#E2E7F0] bg-[#FAFBFD] px-4 py-3 text-sm leading-6 text-[#0B1F3A] outline-none transition placeholder:text-[#9AA7B8] focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E] ${
              fieldErrors.message ? "border-[#8C2F39]" : ""
            }`}
          />
          {fieldErrors.message && (
            <p className="mt-1.5 text-xs text-[#8C2F39]">
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-xs leading-6 text-[#5B6B7F]">
          <input
            required
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(e) => updateField("consent", e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#B8963E]"
          />
          <span>
            I consent to the processing of my personal data for responding to
            this consultation request.
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1.5 text-xs text-[#8C2F39]">{fieldErrors.consent}</p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-[#E2E7F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-[#7B899B]">
          <ShieldCheck size={17} className="shrink-0 text-[#B8963E]" />
          Your information will be treated confidentially.
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#0B1F3A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1B3A6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Request Consultation
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
