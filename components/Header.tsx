"use client";

import { useEffect, useMemo, useRef, useState, startTransition } from "react";
import Link from "next/link";
import { useTranslation } from "@/providers/TranslationProvider";
import BookingModal from "./BookingModal";
import LanguageSwitcher from "@/components/LanguageSwitcher";

interface NavigationLink {
  href: string;
  label: string;
}

export default function Header() {
  const headerRef = useRef<HTMLElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { locale, dictionary } = useTranslation();

  useEffect(() => {
    if (typeof window === "undefined") {
      return () => undefined;
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof document === "undefined" ||
      !headerRef.current
    ) {
      return () => undefined;
    }

    const updateHeaderHeight = () => {
      if (headerRef.current) {
        document.documentElement.style.setProperty(
          "--header-height",
          `${headerRef.current.offsetHeight}px`
        );
      }
    };

    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);

    return () => window.removeEventListener("resize", updateHeaderHeight);
  }, [isScrolled]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return () => undefined;
    }

    const updateViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);

    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      return;
    }
    startTransition(() => setIsMenuOpen(false));
  }, [isDesktop]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return () => undefined;
    }

    const originalOverflow = document.body.style.overflow;
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMenuOpen]);

  const navLinks = useMemo<NavigationLink[]>(() => {
    const homePath = `/${locale}`;
    return [
      { href: homePath, label: dictionary.navigation.home },
      { href: `${homePath}#about`, label: dictionary.navigation.about },
      { href: `/${locale}/rooms`, label: dictionary.navigation.rooms },
      { href: `${homePath}#amenities`, label: dictionary.navigation.amenities },
      { href: `${homePath}#gallery`, label: dictionary.navigation.gallery },
      { href: `${homePath}#contact`, label: dictionary.navigation.contact },
    ];
  }, [dictionary.navigation, locale]);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-white/95 shadow-lg backdrop-blur-sm py-3"
        : "bg-transparent py-5"
        }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className={`text-2xl font-bold transition-colors cursor-pointer ${isScrolled ? "text-[#F89100]" : "text-white"
              }`}
          >
            RAVAN HOTEL
          </Link>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-sm lg:text-base font-medium transition-colors hover:text-[#F89100] cursor-pointer ${isScrolled ? "text-gray-800" : "text-white"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <div className="ml-4">
              <LanguageSwitcher align="right" />
            </div>
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="whitespace-nowrap bg-[#F89100] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#d67d00] transition-colors cursor-pointer ml-2"
            >
              {dictionary.navigation.book}
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden inline-flex items-center justify-center p-2 rounded-md border transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F89100]/70 focus:ring-offset-transparent ${isScrolled
              ? "border-gray-200 text-gray-800"
              : "border-white/30 text-white"
              }`}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity" />
            <div className="fixed left-4 right-4 top-[calc(var(--header-height,4rem)+1rem)] z-50 origin-top rounded-2xl border border-white/20 bg-white/95 px-6 py-6 shadow-xl backdrop-blur">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-gray-800 transition-colors hover:bg-[#F89100] hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsBookingModalOpen(true);
                }}
                className="mt-6 w-full rounded-full bg-[#F89100] px-6 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-[#d67d00]"
              >
                {dictionary.navigation.book}
              </button>
              <div className="mt-6">
                <LanguageSwitcher
                  variant="mobile"
                  onSelect={() => setIsMenuOpen(false)}
                  align="left"
                />
              </div>
            </div>
          </div>
        )}
      </nav>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </header>
  );
}
