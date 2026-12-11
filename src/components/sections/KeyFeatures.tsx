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
    <section className="relative mx-auto  max-w-[1920px] overflow-hidden bg-[#000000] text-white">
      {/* Main Section Container */}
      <div className="relative mx-auto flex min-h-0 w-full max-w-[1920px] items-center justify-center bg-[url('/images/keyfeatures/bg-main.png')] bg-cover bg-center bg-no-repeat px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:min-h-[914px] lg:px-10 lg:py-[79px] 2xl:px-[200px]">
        {/* Ambient Orange Side Glows */}
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#FF8A3D]/10 blur-[130px]" />

        <div className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[#FF8A3D]/10 blur-[130px]" />

        {/* Content Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-8 sm:gap-10 lg:min-h-[666px] lg:gap-[60px]">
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
            <div className="mt-2 inline-flex h-[26px] min-w-[120px] items-center justify-center gap-[10px] rounded-[8px] border border-[#8F542E] bg-[#231F20] px-[14px] py-[6px] text-[10px] font-semibold leading-none tracking-[0.15em] text-[#FF8A3D] transition-all duration-300 hover:border-[#FF8A3D] hover:bg-[#2D211B] sm:h-[28px] sm:min-w-[127px] sm:px-[16px] sm:text-[12px]">
              Key Features
            </div>

            {/* Heading */}
            <h2 className="mt-3 text-center font-mono text-[20px] font-medium leading-[140%] tracking-[-0.04em] text-white transition-transform duration-300 hover:-translate-y-[2px] sm:mt-4 sm:text-[24px] lg:text-[28px]">
              Key Features of{" "}
              <span className="text-[#FF8A3D]">Our SMM Panel</span>
            </h2>

            {/* Subtitle */}
            <p className="mt-2 w-full max-w-[575px] text-center text-[12px] font-medium leading-[150%] tracking-normal text-[#D2D2D2] sm:mt-3 sm:text-[13px] lg:text-[14px]">
              From API integration to drip-feed control, every feature in our
              SMM panel is built to give resellers, creators, and agencies full
              control over how their orders run.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid w-full grid-cols-1 justify-items-center gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:justify-items-stretch lg:gap-[40px]">
            {visibleFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group/card flex h-full w-full max-w-[380px] flex-col rounded-[16px] border-[3px] border-[#8F542E]/75 bg-[#1B1918]/95 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8A3D] hover:shadow-[0_12px_35px_rgba(255,138,61,0.12)] sm:max-w-[420px] sm:rounded-[18px] sm:border-[4px] sm:p-5 lg:min-h-[361px] lg:max-w-[446px] lg:rounded-[20px] lg:p-[28px]">
                {/* Inner Card Content */}
                <div className="flex h-full w-full flex-col items-start gap-3 sm:gap-5 lg:gap-[24px]">
                  {/* Icon Box */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border-[2px] border-[#8F542E]/80 bg-[#252220] p-2.5 shadow-inner transition-all duration-300 group-hover/card:border-[#FF8A3D] group-hover/card:bg-[#30251F] sm:h-14 sm:w-14 sm:rounded-[14px] sm:p-3 lg:h-16 lg:w-16 lg:rounded-[16px]">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={40}
                      height={40}
                      className="h-8 w-8 object-contain transition-transform duration-300 group-hover/card:scale-110 sm:h-9 sm:w-9 lg:h-10 lg:w-10"
                    />
                  </div>

                  {/* Text Container */}
                  <div className="flex w-full min-w-0 flex-col gap-1.5 sm:gap-[8px]">
                    <h3 className="text-[16px] font-semibold leading-[150%] tracking-[0%] text-[#FF8A3D] transition-colors duration-300 group-hover/card:text-[#FFB36B] sm:text-[18px] lg:text-[20px]">
                      {feature.title}
                    </h3>

                    <p className="break-words text-[12px] font-medium leading-[150%] tracking-normal text-[#D2D2D2] transition-colors duration-300 group-hover/card:text-white sm:text-[13px] lg:text-[14px]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Carousel Navigation */}
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            {/* Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous feature"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/75 transition-all duration-300 hover:-translate-x-1 hover:text-[#FF8A3D]">
              <ChevronLeft size={18} strokeWidth={2} />
            </button>

            <div
              className="h-[3px] w-7 rounded-full bg-[#FF8A3D]"
              aria-label="Active carousel indicator"
            />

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
