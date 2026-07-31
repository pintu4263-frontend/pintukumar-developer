"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(10,10,15,0.92)] backdrop-blur-xl border-b border-white/[0.07]"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <span className="font-syne font-extrabold text-2xl grad-text">PK</span>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-10 list-none">
        {navLinks.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="text-sm text-muted hover:text-[#f0f0f5] tracking-wider transition-colors duration-200"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="mailto:ajaysingh426344@gmail.com"
        className="hidden md:inline-flex grad-bg text-white text-sm font-medium px-6 py-2.5 rounded-full hover:opacity-85 transition-opacity"
      >
        Hire Me →
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-[#f0f0f5] text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0f] border-b border-white/[0.07] flex flex-col items-center gap-6 py-8 md:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-muted hover:text-[#f0f0f5] tracking-wider transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:ajaysingh426344@gmail.com"
            className="grad-bg text-white text-sm font-medium px-6 py-2.5 rounded-full"
          >
            Hire Me →
          </a>
        </div>
      )}
    </nav>
  );
}
