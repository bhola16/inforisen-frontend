"use client";

import Image from "next/image";
import Link from "next/link";
import { LockKeyhole, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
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
    <header className="relative z-50 w-full border-b border-border bg-background text-foreground transition-colors duration-300">
      <nav className="relative mx-auto flex min-h-[88px] w-full max-w-[1920px] items-center justify-between gap-4 px-5 py-7 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-[260px]">
        {/* Logo */}
        <Link
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex h-8 w-[107px] shrink-0 items-center text-2xl font-bold tracking-tight">
          Inforisen
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden h-[21px] w-[449px] shrink-0 items-center justify-between lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium transition-colors duration-300 hover:text-[#FF8A3D]">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex h-8 shrink-0 items-center gap-3">
          {/* Sign In */}
          <Link
            href="/sign-in"
            className="flex h-[21px] shrink-0 items-center gap-1.5 text-sm font-medium transition-colors hover:text-[#FF8A3D]">
            <LockKeyhole size={15} strokeWidth={1.8} />
            <span>Sign in</span>
          </Link>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            disabled={!mounted}
            className="relative h-8 w-[72px] shrink-0 overflow-hidden rounded-full border border-border bg-cover bg-center transition-colors"
            style={{
              backgroundImage: "url('/images/toggle-bg.jpg')",
            }}>
            {mounted && (
              <span
                className={`absolute top-0.5 flex h-[26px] w-[26px] items-center justify-center rounded-full transition-all duration-300 ${
                  resolvedTheme === "dark" ? "left-0.5" : "left-[42px]"
                }`}>
                <Image
                  src="/images/sunny.gif"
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
          className={`absolute left-0 right-0 top-full overflow-hidden border-b border-border bg-background text-foreground transition-all duration-300 lg:hidden ${
            menuOpen
              ? "visible max-h-80 opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}>
          <div className="flex flex-col px-6 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-border/60 py-3 text-sm font-medium transition-colors last:border-0 hover:text-[#FF8A3D]">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
