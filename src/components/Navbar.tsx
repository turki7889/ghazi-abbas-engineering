"use client";

import { useEffect, useState } from "react";
import { RiWhatsappFill, RiMenu4Fill, RiCloseLine } from "react-icons/ri";
import { NAV_LINKS, whatsappLink, OFFICE_NAME_SHORT } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-dark/95 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-tight group">
          <span className="text-2xl font-extrabold text-white">
            {OFFICE_NAME_SHORT}
          </span>
          <span className="text-[11px] tracking-wide text-brass group-hover:text-brass-dark transition-colors">
            للإستشارات الهندسية · جازان
          </span>
          <span className="mt-1 h-0.5 w-8 bg-brass transition-all group-hover:w-12" />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/85 hover:text-brass transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brass hover:bg-brass-dark text-navy-dark font-bold px-5 py-2.5 text-sm transition-colors shadow-card"
          >
            <RiWhatsappFill className="text-lg" />
            تواصل عبر واتساب
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden text-white text-3xl"
          aria-label="القائمة"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <RiCloseLine /> : <RiMenu4Fill />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-navy-dark/95 backdrop-blur-md ${
          menuOpen ? "max-h-96 border-t border-white/10" : "max-h-0"
        }`}
      >
        <nav className="container-custom flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-white/90 font-semibold border-b border-white/5 hover:text-brass"
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-brass text-navy-dark font-bold px-5 py-3"
          >
            <RiWhatsappFill className="text-xl" />
            تواصل عبر واتساب
          </a>
        </nav>
      </div>
    </header>
  );
}
