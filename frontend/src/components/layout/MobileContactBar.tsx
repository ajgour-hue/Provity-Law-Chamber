import Link from "next/link";
import { Phone, MessageCircle, CalendarDays } from "lucide-react";

export default function MobileContactBar() {
  return (
    <div className="fixed bottom-0 left-0 z-50 grid w-full grid-cols-3 border-t border-white/10 bg-navy py-3 shadow-2xl md:hidden">

      <a
        href="tel:+910000000000"
        className="flex flex-col items-center gap-1 text-white/80"
      >
        <Phone size={19} className="text-gold" />
        <span className="text-xs">Call</span>
      </a>

      <a
        href="https://wa.me/910000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-white/80"
      >
        <MessageCircle size={19} className="text-gold" />
        <span className="text-xs">WhatsApp</span>
      </a>

      <Link
        href="/contact"
        className="flex flex-col items-center gap-1 text-white/80"
      >
        <CalendarDays size={19} className="text-gold" />
        <span className="text-xs">Book</span>
      </Link>

    </div>
  );
}