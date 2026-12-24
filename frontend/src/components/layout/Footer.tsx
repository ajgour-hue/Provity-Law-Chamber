import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import BookConsultationButton from "@/components/booking/BookConsultationButton";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Practice Areas", href: "/practice-areas" },
  { name: "Our Team", href: "/team" },
  { name: "Insights", href: "/insights" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Disclaimer", href: "/disclaimer" },
];

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="w-full border-t border-[#B8963E]/70 bg-[#0B1F3A] text-white">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.1fr_1.4fr_1fr] lg:gap-16 lg:py-16">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              aria-label="Probity Law Chamber Home"
              className="group flex items-center gap-3"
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
                  stroke="#EEF1F6"
                  strokeWidth="1.5"
                />
                <path
                  d="M11 8.5H16.8C19.6 8.5 20.6 9.8 20.6 11.4C20.6 13 19.4 14.3 16.8 14.3M11 14.3H16.8C19.9 14.3 21.2 15.7 21.2 17.6C21.2 19.5 19.8 21 16.8 21H11V8.5Z"
                  stroke="#EEF1F6"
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
                <span className="font-serif text-[19px] font-semibold tracking-tight text-white">
                  PROBITY
                </span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#B8963E]">
                  LAW CHAMBER
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-[300px] text-sm leading-7 text-[#B6C2D2]">
              Committed to delivering trusted legal solutions with integrity,
              professionalism and excellence.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8963E]">
                Explore
              </h3>

              <ul className="flex flex-col gap-2">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-[#B6C2D2] transition-all duration-200 hover:translate-x-1 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8963E]">
                Legal
              </h3>

              <ul className="flex flex-col gap-2">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-[#B6C2D2] transition-colors duration-200 hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8963E]">
              Get In Touch
            </h3>

            <p className="max-w-[280px] text-sm leading-7 text-[#B6C2D2]">
              Looking for reliable legal guidance? Connect with our team to
              discuss your legal requirements.
            </p>

            <BookConsultationButton className="mt-6 inline-flex items-center gap-3 rounded-[4px] border border-[#0B1F3A] bg-[#B8963E] px-[22px] py-[12px] text-sm font-semibold tracking-wide text-[#0B1F3A] transition-all duration-200 hover:-translate-y-[1px] hover:border-[#B8963E] hover:bg-white">
              Book Consultation
              <ArrowUpRight size={16} />
            </BookConsultationButton>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#8FA0B5]">
            © {currentYear} PROBITY LAW CHAMBER. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs text-[#8FA0B5] transition-colors duration-200 hover:text-[#B8963E]"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
