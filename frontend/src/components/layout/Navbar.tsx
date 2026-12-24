"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import BookConsultationButton from "@/components/booking/BookConsultationButton";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Practice Areas", href: "/practice-areas" },
  { name: "Team", href: "/team" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E7F0] bg-white">
      <nav
        className="mx-auto grid h-20 max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 justify-self-start"
          aria-label="Probity Law Chamber Home"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="h-8 w-8 shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="1.5"
              y="1.5"
              width="29"
              height="29"
              rx="2"
              stroke="#0B1F3A"
              strokeWidth="1.5"
            />
            <path
              d="M11 8.5H16.8C19.6 8.5 20.6 9.8 20.6 11.4C20.6 13 19.4 14.3 16.8 14.3M11 14.3H16.8C19.9 14.3 21.2 15.7 21.2 17.6C21.2 19.5 19.8 21 16.8 21H11V8.5Z"
              stroke="#0B1F3A"
              strokeWidth="1.75"
              strokeLinecap="square"
              strokeLinejoin="round"
            />
            <line
              x1="8"
              y1="24.5"
              x2="24"
              y2="24.5"
              stroke="#B8963E"
              strokeWidth="1.5"
            />
          </svg>

          <div className="flex flex-col leading-tight">
            <span className="font-serif text-[19px] font-semibold tracking-tight text-[#0B1F3A]">
              PROBITY
            </span>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#B8963E]">
              LAW CHAMBER
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative whitespace-nowrap py-2 text-[14px] font-medium transition-colors duration-200
                after:absolute after:bottom-[2px] after:left-0 after:h-[1.5px] after:w-full after:origin-center after:scale-x-0 after:bg-[#B8963E] after:transition-transform after:duration-300
                hover:text-[#0B1F3A] hover:after:scale-x-100
                ${
                  isActive(link.href)
                    ? "text-[#0B1F3A] after:scale-x-100"
                    : "text-[#5B6B7F]"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Consultation Button */}
        <div className="hidden justify-self-end lg:flex">
          <BookConsultationButton className="inline-flex items-center justify-center whitespace-nowrap rounded-[4px] border border-[#0B1F3A] bg-[#0B1F3A] px-[22px] py-[11px] text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:-translate-y-[1px] hover:border-[#1B3A6B] hover:bg-[#1B3A6B]">
            Schedule a Consultation
          </BookConsultationButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="col-start-3 flex h-[42px] w-[42px] items-center justify-center justify-self-end rounded border border-[#E2E7F0] text-[#0B1F3A] transition-colors hover:bg-[#EEF1F6] lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobileMenu"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobileMenu"
        hidden={!isOpen}
        className="border-t border-[#E2E7F0] bg-white px-6 pb-7 pt-4 lg:hidden"
      >
        <div className="mb-5 flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`border-b border-[#E2E7F0] px-1 py-4 text-base font-medium transition-colors hover:pl-2 hover:text-[#0B1F3A]
                ${
                  isActive(link.href)
                    ? "text-[#B8963E]"
                    : "text-[#0F1B2D]"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <BookConsultationButton
          onBeforeOpen={() => setIsOpen(false)}
          className="flex w-full items-center justify-center rounded-[4px] bg-[#0B1F3A] px-5 py-[13px] text-center text-[15px] font-semibold text-white transition-colors hover:bg-[#1B3A6B]"
        >
          Schedule a Consultation
        </BookConsultationButton>
      </div>
    </header>
  );
}
