"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { NAV_LINKS } from "@/data";
import { Menu, X, ChevronDown } from "lucide-react";
import "./Navbar.css";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);

    if (!href.startsWith("#")) {
      // Regular page link (e.g. /about)
      router.push(href);
      return;
    }

    if (pathname === "/") {
      // Already on homepage, just scroll to section
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to homepage with the hash
      router.push(`/${href}`);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown and mobile menu on outside click
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (navbarRef.current && !navbarRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <nav ref={navbarRef} className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner" >
        {/* Logo */}
        <a href="#" className="navbar-logo">
          <Image
            src="/logo.png"
            alt="Beautcia"
            width={36}
            height={36}
            priority
          />
          <span>
            Beaut<span className="brand-text">cia</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="navbar-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA with Dropdown */}
        <div className="navbar-dropdown" ref={dropdownRef}>
          <button
            className="navbar-cta"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Download App
            <ChevronDown size={14} className={`navbar-dropdown-icon ${dropdownOpen ? "open" : ""}`} />
          </button>
          {dropdownOpen && (
            <div className="navbar-dropdown-menu">
              <a
                href="https://play.google.com/store/apps/details?id=com.yeka1.beautcia"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-dropdown-item"
              >
                Download Android App
              </a>
              <a
                href="https://apps.apple.com/us/app/beautcia/id6754828178"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-dropdown-item"
              >
                Download IOS App
              </a>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="navbar-mobile-toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="navbar-mobile-menu">
          <div className="navbar-mobile-menu-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <div className="navbar-mobile-dropdown">
              <a
                href="https://play.google.com/store/apps/details?id=com.yeka1.beautcia"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-mobile-cta"
                onClick={() => setMobileOpen(false)}
              >
                Download Android App
              </a>
              <a
                href="https://apps.apple.com/us/app/beautcia/id6754828178"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-mobile-cta"
                onClick={() => setMobileOpen(false)}
              >
                Download IOS App
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
