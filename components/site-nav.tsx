"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SiteNav() {
  const pathname = usePathname();
  const isPlay = pathname === "/play";
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const links = isPlay
    ? [{ label: "Collections", href: "#collections" }]
    : [
        { label: "Projects", href: "/#projects" },
        { label: "About", href: "/#about" },
        { label: "Skills", href: "/#skills" },
        { label: "Journey", href: "/#journey" },
        { label: "Contact", href: "/#contact" },
      ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${isPlay ? " site-header-play" : ""}`}>
      <div className="nav-container">
        <Link
          aria-current={!isPlay ? "page" : undefined}
          aria-label="Kairo home"
          className="brand-lockup"
          href="/"
          onClick={closeMenu}
        >
          <span className="brand-mark">k.</span>
          <span className="brand-name">
            KAIRO<span className="brand-period">.</span>
            <span className="brand-role">
              {isPlay ? "KAIRO.HUES" : "DEVELOPER"}
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map((link) => (
            <Link
              className="nav-link"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className={`mode-switch${isPlay ? " mode-switch-active" : ""}`}
            href={isPlay ? "/" : "/play"}
          >
            <span className="mode-indicator" />
            {isPlay ? "Developer mode" : "Kairo.Hues"}
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile navigation"
            className="mobile-nav"
            exit={{ opacity: 0, y: -8 }}
            id="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          >
            {links.map((link) => (
              <Link
                className="mobile-nav-link"
                href={link.href}
                key={link.label}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="mobile-nav-mode"
              href={isPlay ? "/" : "/play"}
              onClick={closeMenu}
            >
              {isPlay ? "Developer mode" : "Explore Kairo.Hues"}
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
