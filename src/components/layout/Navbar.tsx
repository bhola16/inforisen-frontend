"use client";

import { LockKeyhole, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Service", href: "#services" },
  { name: "Api", href: "#api" },
  { name: "About Us", href: "#about" },
  { name: "Contact Us", href: "#contact" },
  { name: "Blog", href: "#blog" },
];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleNavClick = (href: string) => {
    setMenuOpen(false);

    requestAnimationFrame(() => {
      const target = document.getElementById(href.replace("#", ""));

      target?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[99] mx-auto w-full max-w-[1920px] border-b border-white/20 bg-black text-white shadow-sm transition-colors duration-300">
      {/* Main Container - 1920px */}
      <div className="mx-auto max-w-[1920px] px-5 sm:px-8 md:px-12 lg:px-0">
        {/* Content Container - 1400px */}
        <nav className="relative mx-auto flex min-h-[88px] w-full max-w-[1400px] items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="group flex shrink-0 items-center text-xl font-bold tracking-tight transition-all duration-300 hover:scale-[1.03] hover:text-[#FF8A3D] sm:text-2xl">
            Inforisen
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden flex-1 items-center justify-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="group relative whitespace-nowrap py-2 text-[16px] font-medium transition-colors duration-300 hover:text-[#FF8A3D]">
                {link.name}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#FF8A3D] transition-all duration-300 ease-out group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {/* Sign In */}
            <Link
              href="/#sign-in"
              className="group flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:text-[#FF8A3D]">
              <LockKeyhole
                size={15}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:rotate-[-10deg] group-hover:scale-110"
              />
              <span>Sign in</span>
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              disabled={!mounted}
              className="group relative h-8 w-[72px] shrink-0 overflow-hidden rounded-full border border-white/20 bg-cover bg-center shadow-inner transition-all duration-300 hover:border-[#FF8A3D]/70 hover:shadow-[0_0_12px_rgba(255,138,61,0.25)] disabled:cursor-not-allowed"
              style={{
                backgroundImage: "url('/images/heromain/toggle-bg.jpg')",
              }}>
              {mounted && (
                <span
                  className={`absolute top-0.5 flex h-[26px] w-[26px] items-center justify-center rounded-full transition-all duration-300 ease-in-out group-hover:scale-110 ${
                    resolvedTheme === "dark" ? "left-0.5" : "left-[42px]"
                  }`}>
                  <Image
                    src="/images/heromain/sunny.gif"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    className="h-[26px] w-[26px] rounded-full object-cover transition-transform duration-500 group-hover:rotate-45"
                  />
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300 hover:bg-white/10 hover:text-[#FF8A3D] active:scale-90 lg:hidden">
              {menuOpen ? (
                <X size={22} className="transition-transform duration-300" />
              ) : (
                <Menu size={22} className="transition-transform duration-300" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`absolute left-0 right-0 top-full overflow-hidden border-b border-white/10 bg-black text-white shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
              menuOpen
                ? "visible max-h-80 translate-y-0 opacity-100"
                : "invisible max-h-0 -translate-y-2 opacity-0"
            }`}>
            <div className="flex flex-col px-5 py-3">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    transitionDelay: menuOpen ? `${index * 35}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between border-b border-white/10 py-3 text-sm font-medium transition-all duration-300 last:border-0 hover:translate-x-1 hover:text-[#FF8A3D] ${
                    menuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0"
                  }`}>
                  <span>{link.name}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A3D] opacity-0 transition-all duration-300 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
