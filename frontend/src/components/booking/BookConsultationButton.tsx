"use client";

import type { ReactNode } from "react";
import { useBookingModal } from "./BookingModalProvider";

type BookConsultationButtonProps = {
  children: ReactNode;
  className?: string;
  defaultPracticeArea?: string;
  onBeforeOpen?: () => void;
};

export default function BookConsultationButton({
  children,
  className,
  defaultPracticeArea,
  onBeforeOpen,
}: BookConsultationButtonProps) {
  const { openBookingModal } = useBookingModal();

  return (
    <button
      type="button"
      onClick={() => {
        onBeforeOpen?.();
        openBookingModal(defaultPracticeArea);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
