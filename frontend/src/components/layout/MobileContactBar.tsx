import Link from "next/link";
import { Phone, MessageCircle, CalendarDays } from "lucide-react";
import { siteConfig } from "@/data/site";
import BookConsultationButton from "@/components/booking/BookConsultationButton";

export default function MobileContactBar() {
  const phoneHref = siteConfig.office.phone
    ? `tel:${siteConfig.office.phone.replace(/\s+/g, "")}`
    : "/contact";
  const whatsappHref = siteConfig.office.whatsapp
    ? `https://wa.me/${siteConfig.office.whatsapp.replace(/\D/g, "")}`
    : "/contact";
  const hasWhatsapp = Boolean(siteConfig.office.whatsapp);

  return (
    <div className="fixed bottom-0 left-0 z-50 grid w-full grid-cols-3 border-t border-white/10 bg-navy py-3 shadow-2xl md:hidden">
      <Link
        href={phoneHref}
        className="flex flex-col items-center gap-1 text-white/80"
        aria-label={
          siteConfig.office.phone
            ? `Call ${siteConfig.office.phone}`
            : "Call — TODO: Phone number pending, open Contact page"
        }
      >
        <Phone size={19} className="text-gold" />
        <span className="text-xs">Call</span>
      </Link>

      {hasWhatsapp ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-white/80"
        >
          <MessageCircle size={19} className="text-gold" />
          <span className="text-xs">WhatsApp</span>
        </a>
      ) : (
        <Link
          href="/contact"
          className="flex flex-col items-center gap-1 text-white/80"
          aria-label="WhatsApp — TODO: Number pending, open Contact page"
        >
          <MessageCircle size={19} className="text-gold" />
          <span className="text-xs">Contact</span>
        </Link>
      )}

      <BookConsultationButton className="flex flex-col items-center gap-1 text-white/80">
        <CalendarDays size={19} className="text-gold" />
        <span className="text-xs">Book</span>
      </BookConsultationButton>
    </div>
  );
}
