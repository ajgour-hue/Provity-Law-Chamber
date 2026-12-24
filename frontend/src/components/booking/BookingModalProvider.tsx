"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";
import ConsultationForm from "./ConsultationForm";

type BookingModalContextValue = {
  openBookingModal: (defaultPracticeArea?: string) => void;
  closeBookingModal: () => void;
};

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function useBookingModal(): BookingModalContextValue {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used inside BookingModalProvider");
  }
  return ctx;
}

export default function BookingModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultPracticeArea, setDefaultPracticeArea] = useState("");
  const [modalKey, setModalKey] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openBookingModal = useCallback((practiceArea = "") => {
    lastTriggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setDefaultPracticeArea(practiceArea);
    setModalKey((prev) => prev + 1);
    setIsOpen(true);
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsOpen(false);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.setTimeout(() => trigger.focus(), 0);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeBookingModal();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBookingModal]);

  return (
    <BookingModalContext.Provider value={{ openBookingModal, closeBookingModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1F3A]/75 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={closeBookingModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#B8963E]/40 bg-white shadow-[0_24px_70px_rgba(11,31,58,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E2E7F0] bg-[#0B1F3A] px-6 py-5 text-white sm:px-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8963E]">
                  PROVITY Law Chamber
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl"
                >
                  Schedule a Consultation
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeBookingModal}
                aria-label="Close consultation booking form"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-white transition hover:border-[#B8963E] hover:text-[#B8963E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8963E]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <p className="mb-6 text-sm leading-6 text-[#5B6B7F]">
                Share your contact details, practice area and preferred date.
                Our office will review your request and respond shortly.
              </p>

              <ConsultationForm
                key={modalKey}
                defaultPracticeArea={defaultPracticeArea}
                compact
              />
            </div>
          </div>
        </div>
      )}
    </BookingModalContext.Provider>
  );
}
