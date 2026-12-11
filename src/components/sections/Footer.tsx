"use client";

import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    src: "/images/palenservices/facebook.png",
  },
  {
    name: "Instagram",
    href: "#",
    src: "/images/palenservices/instagram.png",
  },
  {
    name: "LinkedIn",
    href: "#",
    src: "/images/palenservices/linkedin.png",
  },
  {
    name: "X (Twitter)",
    href: "#",
    src: "/images/palenservices/x.png",
  },
  {
    name: "TikTok",
    href: "#",
    src: "/images/palenservices/tiktok.png",
  },
  {
    name: "Telegram",
    href: "#",
    src: "/images/palenservices/telegram.png",
  },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Sign Up", href: "/signup" },
];

const helpLinks = [
  { label: "API", href: "/api" },
  { label: "Payment Method", href: "/payment-method" },
  { label: "Blog", href: "/blog" },
  { label: "Tutorial Video", href: "/tutorials" },
];

const ourServices = [
  { label: "Facebook SMM Panel", href: "/services/facebook" },
  { label: "Youtube SMM Channel", href: "/services/youtube" },
  { label: "TikTok SMM Channel", href: "/services/tiktok" },
  { label: "X(Twitter) SMM Channel", href: "/services/twitter" },
  { label: "Telegram SMM Channel", href: "/services/telegram" },
  { label: "Spotify SMM Channel", href: "/services/spotify" },
];

const serviceAreas = [
  { label: "SMM Panel BD", href: "/countries/bangladesh" },
  { label: "SMM Panel UK", href: "/countries/uk" },
  { label: "SMM Panel India", href: "/countries/india" },
  { label: "SMM Panel Indonesia", href: "/countries/indonesia" },
  { label: "SMM Panel Thailand", href: "/countries/thailand" },
  { label: "SMM Panel Pakistan", href: "/countries/pakistan" },
];

const headingClass =
  "font-sans text-[14px] font-semibold leading-[150%] text-[#FF8A3D]";

const linkClass =
  "font-sans text-[13px] font-normal leading-[150%] text-[#D2D2D2] transition-colors hover:text-[#FF8A3D]";

const Footer = () => {
  return (
    <footer className="relative isolate mx-auto flex w-full max-w-[1920px] flex-col justify-between overflow-hidden bg-[#06030F] pt-[70px] text-white sm:pt-[100px] lg:min-h-[800px] lg:gap-[120px]">
      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-y-[34px] px-5 sm:px-8 lg:min-h-[429px] lg:px-0">
        {/* Brand & Social Media */}
        <div className="flex w-full flex-col items-center justify-between gap-8 border-b border-[#FF8A3D]/50 pb-[24px] text-center lg:min-h-[147px] lg:flex-row lg:items-start lg:text-left">
          {/* Brand Introduction */}
          <div className="flex w-full max-w-[480px] flex-col items-center gap-3 lg:items-start">
            <Link href="/#home" className="w-fit">
              <Image
                src="/images/palenservices/inforisen-logo.png"
                alt="Inforisen"
                width={220}
                height={42}
                className="h-auto w-[180px] object-contain sm:w-[220px]"
              />
            </Link>

            <p className="w-full max-w-[480px] font-sans text-[14px] font-normal leading-[150%] tracking-normal text-[#D2D2D2]">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center gap-3 p-2 lg:items-start">
            <span className="font-sans text-[18px] font-medium leading-[150%] text-[#FF8A3D]">
              Follow Us On Social Media
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {socialLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-label={item.name}
                  title={item.name}
                  className="group flex h-12 w-12 items-center justify-center rounded-[7px] bg-[linear-gradient(152.14deg,rgba(253,245,166,0.7)_9.96%,rgba(255,138,61,0.7)_100%)] p-px transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_12px_rgba(255,138,61,0.25)]">
                  <span className="flex h-full w-full items-center justify-center rounded-[6px] bg-[#141210] p-2">
                    <Image
                      src={item.src}
                      alt={item.name}
                      width={24}
                      height={24}
                      sizes="48px"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid w-full grid-cols-1 justify-items-center gap-10 text-center sm:grid-cols-2 sm:gap-x-8 lg:min-h-[265px] lg:grid-cols-[254px_repeat(4,minmax(0,1fr))] lg:justify-items-stretch lg:gap-8 lg:text-left">
          {/* Address & Email */}
          <div className="flex w-full max-w-[254px] flex-col items-center gap-[20px] lg:items-start">
            <div className="flex flex-col items-center gap-2 lg:items-start">
              <h3 className={headingClass}>Address</h3>

              <p className={linkClass}>
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>

            <div className="flex flex-col items-center gap-1.5 lg:items-start">
              <h3 className={headingClass}>Email</h3>

              <a href="mailto:info@dummy.com" className={linkClass}>
                info@dummy.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <h3 className={headingClass}>Quick Links</h3>

            <ul className="flex flex-col items-center gap-2.5 lg:items-start">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <h3 className={headingClass}>Help</h3>

            <ul className="flex flex-col items-center gap-2.5 lg:items-start">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <h3 className={headingClass}>Our Services</h3>

            <ul className="flex flex-col items-center gap-2.5 lg:items-start">
              {ourServices.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className={linkClass}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <h3 className={headingClass}>Service Area</h3>

            <ul className="flex flex-col items-center gap-2.5 lg:items-start">
              {serviceAreas.map((area) => (
                <li key={area.label}>
                  <Link href={area.href} className={linkClass}>
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright & Legal Links */}
        <div className="flex w-full flex-col items-center justify-between gap-4 pt-2 text-center lg:min-h-[21px] sm:flex-row sm:items-center sm:text-left">
          <p className="w-full font-sans text-[12px] font-normal leading-[150%] text-[#D2D2D2] sm:max-w-[672px] sm:text-[13px]">
            © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade
            License (TRAD/CHTG/001212/2025)
          </p>

          <div className="flex w-full flex-wrap items-center justify-center gap-4 sm:w-auto sm:justify-end sm:gap-6">
            <Link href="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>

            <Link href="/terms-and-conditions" className={linkClass}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Wordmark & Light Effect */}
      <div className="relative z-10 flex h-[180px] w-full max-w-[1920px] flex-col items-center justify-end overflow-hidden sm:h-[260px] lg:h-[280px]">
        <div className="relative z-10 mb-8 flex justify-center lg:mb-14">
          <Image
            src="/images/palenservices/inforisen-logo.png"
            alt="Inforisen"
            width={1095}
            height={191}
            className="h-auto w-[280px] object-contain sm:w-[540px] lg:w-[1095px]"
          />
        </div>

        {/* Horizontal Scan Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex h-[128px] w-full max-w-[1920px] flex-col justify-between bg-[#FFFFFF0A] shadow-[inset_0_4px_4px_#FFFFFF29] [background-blend-mode:overlay]">
          <span className="h-px w-full bg-white/25" />
          <span className="h-px w-full bg-white/20" />
          <span className="h-px w-full bg-white/15" />
          <span className="h-px w-full bg-white/10" />
          <span className="h-px w-full bg-white/10" />
          <span className="h-px w-full bg-white/10" />
        </div>
      </div>

      {/* Background Radial Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-[900px] w-full bg-[radial-gradient(40%_100%_at_50%_100%,#FFFFFF_0%,#FFEBD4_18%,#FF8A3D_45%,transparent_100%)] opacity-30 [mask-image:linear-gradient(to_top,black_0%,black_55%,transparent_100%)]"
      />
    </footer>
  );
};

export default Footer;
