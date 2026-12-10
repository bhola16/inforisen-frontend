"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const features = [
  {
    title: "API Integration",
    icon: "/images/keyfeatures/api-integration.png",
    description:
      "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
  },
  {
    title: "Mass Order",
    icon: "/images/keyfeatures/mass-order.png",
    description:
      "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save.",
  },
  {
    title: "Drip Feed System",
    icon: "/images/keyfeatures/drip-feed-system.png",
    description:
      "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
  },
  {
    title: "Auto Refill Protection",
    icon: "/images/keyfeatures/refill.png",
    description:
      "Maintain long-term campaign stability with automated refill monitoring. If any eligible order experiences a natural drop within the guarantee window, our system restores the count automatically without manual ticket submissions.",
  },
  {
    title: "24/7 Live Support",
    icon: "/images/keyfeatures/supports.png",
    description:
      "Get instant assistance whenever you need it through our dedicated ticket and live support desk. Whether you are troubleshooting an API webhook or selecting high-retention services, our team is ready around the clock.",
  },
];

const KeyFeatures = () => {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3;
  const maxIndex = Math.max(0, features.length - visibleCount);

  const handlePrev = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const visibleFeatures = features.slice(startIndex, startIndex + visibleCount);

  return (
    <section className="relative mx-auto max-w-[1920px] overflow-hidden bg-[#0A0807] text-white">
      {/* Main Section Container: 1920 x 914 */}
      <div className="relative mx-auto flex min-h-[914px] w-full max-w-[1920px] items-center justify-center bg-[url('/images/features/main-bg.jpg')] bg-cover bg-center bg-no-repeat px-5 py-[79px] sm:px-8 lg:px-12 2xl:px-[260px]">
        {/* Ambient Orange Side Glows */}
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#FF8A3D]/10 blur-[130px]" />

        <div className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[#FF8A3D]/10 blur-[130px]" />

        {/* Content Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-10 lg:min-h-[666px] lg:gap-[60px]">
          {/* Top Header Block */}
          <div className="flex w-full flex-col items-center text-center">
            {/* Decorative Stars */}
            <div className="flex items-center justify-center gap-1">
              {[10, 20, 30, 20, 10].map((size, index) => (
                <span
                  key={index}
                  className="flex items-center justify-center leading-none text-white/85 transition-transform duration-300 hover:scale-125"
                  style={{ fontSize: `${size}px` }}>
                  ✦
                </span>
              ))}
            </div>

            {/* Badge */}
            <div className="mt-2 inline-flex h-[28px] min-w-[127px] items-center justify-center gap-[10px] rounded-[8px] border border-[#8F542E] bg-[#231F20] px-[16px] py-[6px] text-[12px] font-semibold leading-none tracking-[0.15em] text-[#FF8A3D] transition-all duration-300 hover:border-[#FF8A3D] hover:bg-[#2D211B]">
              Key Features
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-center font-mono text-[22px] font-medium leading-[140%] tracking-[-0.04em] text-white transition-transform duration-300 hover:-translate-y-[2px] sm:text-[28px]">
              Key Features of{" "}
              <span className="text-[#FF8A3D]">Our SMM Panel</span>
            </h2>

            {/* Subtitle */}
            <p className="mt-3 w-full max-w-[575px] text-center text-[13px] font-medium leading-[150%] tracking-normal text-[#D2D2D2] sm:text-[14px]">
              From API integration to drip-feed control, every feature in our
              SMM panel is built to give resellers, creators, and agencies full
              control over how their orders run.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[20px]">
            {visibleFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group/card flex h-full w-full flex-col rounded-[20px] border-[4px] border-[#8F542E]/75 bg-[#1B1918]/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8A3D] hover:shadow-[0_12px_35px_rgba(255,138,61,0.12)] sm:p-[28px] lg:min-h-[361px] lg:max-w-[446px]">
                {/* Inner Card Content */}
                <div className="flex h-full w-full flex-col items-start gap-5 sm:gap-[24px]">
                  {/* Icon Box */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[16px] border-[2px] border-[#8F542E]/80 bg-[#252220] p-3 shadow-inner transition-all duration-300 group-hover/card:border-[#FF8A3D] group-hover/card:bg-[#30251F]">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={40}
                      height={40}
                      className="h-10 w-10 object-contain transition-transform duration-300 group-hover/card:scale-110"
                    />
                  </div>

                  {/* Text Container */}
                  <div className="flex w-full min-w-0 flex-col gap-[8px]">
                    <h3 className="text-[18px] font-semibold leading-[150%] tracking-[0%] text-[#FF8A3D] transition-colors duration-300 group-hover/card:text-[#FFB36B] sm:text-[20px]">
                      {feature.title}
                    </h3>

                    <p className="break-words text-[13px] font-medium leading-[150%] tracking-normal text-[#D2D2D2] transition-colors duration-300 group-hover/card:text-white sm:text-[14px]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Carousel Navigation */}
          <div className="flex items-center justify-center gap-4">
            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous feature"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/75 transition-all duration-300 hover:-translate-x-1 hover:text-[#FF8A3D]">
              <ChevronLeft size={18} strokeWidth={2} />
            </button>

            {/* Active Indicator */}
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-[3px] cursor-pointer rounded-full transition-all duration-300 ${
                    startIndex === idx
                      ? "w-7 bg-[#FF8A3D]"
                      : "w-3 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next feature"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#FF8A3D] transition-all duration-300 hover:translate-x-1 hover:brightness-125">
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
