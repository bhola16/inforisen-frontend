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

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#332A26] text-white transition-colors duration-300 dark:bg-[#231F20]">
      {/* Main Container - 1920px */}
      <div className="mx-auto w-full max-w-[1920px] px-5 sm:px-8 md:px-12 lg:px-0">
        {/* Content Container - 1400px */}
        <nav className="relative mx-auto flex min-h-[68px] w-full max-w-[1400px] items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center text-xl font-bold tracking-tight sm:text-2xl">
            Inforisen
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden flex-1 items-center justify-center gap-5 xl:gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium transition-colors duration-300 hover:text-[#FF8A3D]">
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {/* Sign In */}
            <Link
              href="/sign-in"
              className="flex shrink-0 items-center gap-1.5 text-sm font-medium transition-colors hover:text-[#FF8A3D]">
              <LockKeyhole size={15} strokeWidth={1.8} />
              <span>Sign in</span>
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              disabled={!mounted}
              className="relative h-8 w-[72px] shrink-0 overflow-hidden rounded-full border border-white/20 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/heromain/toggle-bg.jpg')",
              }}>
              {mounted && (
                <span
                  className={`absolute top-0.5 flex h-[26px] w-[26px] items-center justify-center rounded-full transition-all duration-300 ${
                    resolvedTheme === "dark" ? "left-0.5" : "left-[42px]"
                  }`}>
                  <Image
                    src="/images/heromain/sunny.gif"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    className="h-[26px] w-[26px] rounded-full object-cover"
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
              className="flex h-8 w-8 items-center justify-center transition-colors hover:text-[#FF8A3D] lg:hidden">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`absolute left-0 right-0 top-full overflow-hidden border-b border-white/10 bg-[#332A26] text-white transition-all duration-300 dark:bg-[#231F20] lg:hidden ${
              menuOpen
                ? "visible max-h-80 opacity-100"
                : "invisible max-h-0 opacity-0"
            }`}>
            <div className="flex flex-col px-5 py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-white/10 py-3 text-sm font-medium transition-colors last:border-0 hover:text-[#FF8A3D]">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
