"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const advantages = [
  {
    title: "High-Quality Engagements",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
    icon: "/images/advantages/icon-1.png",
  },
  {
    title: "Wide Range of Services",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
    icon: "/images/advantages/icon-2.png",
  },
  {
    title: "User-Friendly Dashboard",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
    icon: "/images/advantages/icon-3.png",
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    icon: "/images/advantages/icon-4.png",
  },
  {
    title: "10+ Methods Payment Systems",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTBs, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    icon: "/images/advantages/icon-5.png",
  },
  {
    title: "Orders start in 1 minute",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    icon: "/images/advantages/icon-6.png",
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly; maximum wait time is 5 minutes. Whether you are troubleshooting an order or midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    icon: "/images/advantages/icon-7.png",
  },
  {
    title: "Refund Opportunity",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    icon: "/images/advantages/icon-8.png",
  },
  {
    title: "Country-Specific Services",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, Thailand, and more. So your followers, likes, and views come from the audience that actually matters to your campaign.",
    icon: "/images/advantages/icon-9.png",
  },
];

const starSizes = [10, 20, 30, 20, 10];

const Advantages = () => {
  return (
    <section className="relative isolate mx-auto w-full max-w-[1920px] overflow-hidden bg-black px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-20 2xl:px-[150px]">
      {/* Section Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/advantages/bg-vector-main.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-black/10"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-10 sm:gap-12 lg:gap-[60px]">
        {/* Top Heading Section */}
        <div className="flex w-full max-w-[885px] flex-col items-center gap-2 text-center">
          {/* Decorative Stars */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-1.5 text-[#F5E8D8]">
            {starSizes.map((size, index) => (
              <span
                key={index}
                className="inline-flex items-center justify-center leading-none"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  fontSize: `${size}px`,
                }}>
                ✦
              </span>
            ))}
          </div>

          {/* Badge */}
          <span className="inline-flex h-[28px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 py-[6px] font-sans text-[12px] font-semibold leading-none tracking-[0.15em] text-[#FF8A3D]">
            The key Power
          </span>

          {/* Main Heading */}
          <h2 className="mt-1 font-mono text-[21px] font-medium leading-[140%] tracking-[-0.04em] text-white sm:text-[24px] md:text-[28px]">
            Advantages of Using{" "}
            <span className="text-[#FF8A3D]">Our Top SMM Panels Services</span>
          </h2>

          {/* Subtitle */}
          <p className="mt-1 max-w-[800px] font-sans text-[12px] font-medium leading-[150%] text-[#D2D2D2] sm:text-[13px] sm:text-[14px]">
            Every order you place on our premium SMM panel comes backed by
            quality delivery, competitive pricing, and support that keeps your
            campaigns running without interruption.
          </p>
        </div>

        {/* Advantages Cards */}
        <div className="grid w-full grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-[30px]">
          {advantages.map((advantage) => (
            <article
              key={advantage.title}
              className="group relative flex min-h-[250px] w-full max-w-[340px] flex-col items-start gap-3 overflow-hidden rounded-[16px] p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0px_12px_35px_rgba(255,138,61,0.16)] sm:min-h-[260px] sm:max-w-[280px] sm:gap-3 sm:rounded-[16px] sm:p-4 lg:h-[340px] lg:min-h-0 lg:max-w-none lg:gap-4 lg:rounded-[20px] lg:p-8"
              style={{
                background:
                  "linear-gradient(180deg, #010101 20.03%, rgba(255, 138, 61, 0.32) 293.36%)",
              }}>
              {/* Gradient Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 rounded-[20px] transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  padding: "1px",
                  background:
                    "linear-gradient(180deg, #FF8A3D 0%, #231F20 100%)",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />

              {/* Subtle Hover Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 z-0 h-48 w-48 rounded-full bg-[#FF8A3D]/0 blur-[75px] transition-all duration-500 group-hover:bg-[#FF8A3D]/20"
              />

              {/* Card Content */}
              <div className="relative z-10 flex w-full flex-1 flex-col items-start gap-3 sm:gap-4 lg:gap-6">
                {/* Icon */}
                <div className="relative flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[#FF8A3D]/30 bg-white/[0.04] transition-all duration-300 group-hover:scale-105 group-hover:border-[#FF8A3D]/70 group-hover:bg-white/[0.08] sm:h-[68px] sm:w-[68px] lg:h-[80px] lg:w-[80px] lg:rounded-[12px]">
                  <Image
                    src={advantage.icon}
                    alt=""
                    width={56}
                    height={56}
                    sizes="56px"
                    className="h-[42px] w-[42px] object-contain transition-transform duration-300 group-hover:scale-110 sm:h-[48px] sm:w-[48px] lg:h-[56px] lg:w-[56px]"
                  />
                </div>

                {/* Title and Description */}
                <div className="flex w-full flex-col gap-1.5 sm:gap-2">
                  <h3 className="font-sans text-[14px] font-semibold leading-[150%] text-[#FF8A3D] sm:text-[15px] lg:text-[17px]">
                    {advantage.title}
                  </h3>

                  <p className="font-sans text-[11px] font-medium leading-[150%] text-[#D2D2D2] sm:text-[12px] lg:text-[13px]">
                    {advantage.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <Link
          href="#services"
          className="group relative inline-flex h-[56px] w-[148px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FFEDDB]/60 bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] px-7 py-3 font-sans text-[13px] font-semibold text-white shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0px_8px_24px_rgba(255,138,61,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black active:translate-y-0">
          {/* Button Background Image */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0">
            <Image
              src="/images/advantages/button-bg.png"
              alt=""
              fill
              sizes="148px"
              className="object-cover opacity-40 mix-blend-plus-lighter transition-transform duration-500 group-hover:scale-110"
            />
          </span>

          {/* Button Content */}
          <span className="relative z-10 whitespace-nowrap">Buy Now</span>

          <ArrowUpRight
            size={15}
            className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default Advantages;
