"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Practice Areas", href: "/practice-areas" },
  { name: "Team", href: "/team" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrollSnapshot() {
  return window.scrollY > 16;
}

function getServerScrollSnapshot() {
  return false;
}

export function ProbityMark({
  className,
  strokeColor = "#0B1F3A",
  accentColor = "#B8963E",
}: {
  className: string;
  strokeColor?: string;
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="2"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      <path
        d="M11.5 21V8.5H16.6C19.2 8.5 20.8 10 20.8 12.3C20.8 14.6 19.2 16.1 16.6 16.1H11.5"
        stroke={strokeColor}
        strokeWidth="1.9"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line
        x1="8.5"
        y1="24.5"
        x2="23.5"
        y2="24.5"
        stroke={accentColor}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getServerScrollSnapshot
  );

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const isActive = (href: string) => {
    if (pathname === href || pathname.startsWith(`${href}/`)) {
      return true;
    }
    const sectionId = href.replace(/^\//, "");
    return pathname === "/" && activeHash === `#${sectionId}`;
  };

  // Highlight matching in-page sections when scrolling on a page containing them.
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace(/^\//, ""));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.1, 0.4, 0.7],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Lock background scroll, close on Escape, and manage focus for the mobile drawer.
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleViewportChange);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleViewportChange);
    };
  }, [isOpen, closeMenu]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-[background-color,box-shadow,border-color] duration-300 ease-out motion-reduce:transition-none ${
          isScrolled
            ? "border-[#E2E7F0]/90 bg-white/90 shadow-[0_8px_24px_rgba(11,31,58,0.08)] backdrop-blur-md"
            : "border-[#E2E7F0] bg-white shadow-none"
        }`}
      >
        <div
          className={`mx-auto grid max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 transition-[height] duration-300 ease-out motion-reduce:transition-none sm:px-8 lg:gap-6 lg:px-8 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="PROBITY Law Chamber Home"
            className="group flex w-fit items-center gap-3 justify-self-start rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4"
          >
            <ProbityMark
              className={`shrink-0 transition-[width,height] duration-300 ease-out motion-reduce:transition-none ${
                isScrolled ? "h-8 w-8" : "h-9 w-9"
              }`}
            />

            <span className="flex flex-col leading-none">
              <span className="font-serif text-[19px] font-semibold tracking-[0.06em] text-navy transition-colors duration-200 group-hover:text-royal motion-reduce:transition-none">
                PROBITY
              </span>
              <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-gold">
                LAW CHAMBER
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-6 lg:flex xl:gap-9"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const routeActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={
                    routeActive ? "page" : active ? "location" : undefined
                  }
                  className={`relative whitespace-nowrap rounded-[2px] py-2 text-[15px] font-medium transition-colors duration-200 ease-out motion-reduce:transition-none
                    after:absolute after:bottom-0.5 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none
                    hover:text-navy hover:after:scale-x-100
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4
                    ${
                      active
                        ? "text-navy after:scale-x-100"
                        : "text-[#3A4A5E] after:scale-x-0"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden justify-self-end lg:flex">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[4px] border border-navy bg-navy px-5 py-2.5 text-[14px] font-semibold tracking-[0.02em] text-white transition-all duration-200 ease-out hover:-translate-y-px hover:border-royal hover:bg-royal hover:shadow-[0_6px_16px_rgba(11,31,58,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            className="col-start-3 flex h-11 w-11 items-center justify-center justify-self-end rounded-[4px] border border-[#E2E7F0] bg-white text-navy transition-colors duration-200 hover:border-gold/60 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Backdrop (sibling of header so backdrop-blur never traps fixed positioning) */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] bg-navy/50 backdrop-blur-[2px] transition-opacity duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Slide-In Drawer */}
      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-[340px] flex-col border-l border-[#E2E7F0] bg-white shadow-[-16px_0_40px_rgba(11,31,58,0.16)] transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-[#E2E7F0] px-6">
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="PROBITY Law Chamber Home"
            className="flex items-center gap-2.5 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4"
          >
            <ProbityMark className="h-8 w-8 shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[17px] font-semibold tracking-[0.06em] text-navy">
                PROBITY
              </span>
              <span className="mt-1 text-[8.5px] font-semibold uppercase tracking-[0.22em] text-gold">
                LAW CHAMBER
              </span>
            </span>
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#E2E7F0] text-navy transition-colors duration-200 hover:border-gold/60 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <X size={21} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col overflow-y-auto px-6 py-4"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            const routeActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                aria-current={
                  routeActive ? "page" : active ? "location" : undefined
                }
                className={`flex min-h-[54px] items-center justify-between border-b border-[#E2E7F0] px-1 text-[17px] font-medium transition-colors duration-200 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold motion-reduce:transition-none ${
                  active ? "text-navy" : "text-[#3A4A5E]"
                }`}
              >
                <span
                  className={`relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300 motion-reduce:after:transition-none ${
                    active ? "after:scale-x-100" : "after:scale-x-0"
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-[#E2E7F0] bg-white p-6">
          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex min-h-[52px] w-full items-center justify-center rounded-[4px] border border-navy bg-navy px-6 py-3 text-[15px] font-semibold tracking-[0.02em] text-white transition-all duration-200 hover:border-royal hover:bg-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Contact Us
          </Link>
        </div>
      </aside>
    </>
  );
}
