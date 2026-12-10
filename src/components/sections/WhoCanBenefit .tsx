"use client";

import { ArrowUpRight, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const benefits = [
  {
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    title: "E-commerce & Local Businesses",
    description:
      "Grow your business visibility and reach more potential customers with reliable social media services. Our panel helps businesses maintain an active online presence, build engagement, and support their digital marketing campaigns.",
  },
  {
    title: "Influencers & Content Creators",
    description:
      "Build your online presence and support your content strategy with flexible social media services. Manage campaigns across multiple platforms from one convenient dashboard.",
  },
  {
    title: "Musicians & Artists",
    description:
      "Promote your music, creative work, and releases across social platforms. Reach a wider audience and manage promotional campaigns with convenient ordering tools.",
  },
  {
    title: "Startups & New Brands",
    description:
      "Give your new brand a stronger social media presence. Access affordable services and manage your campaigns efficiently as your business grows.",
  },
  {
    title: "Non-Profits & Event Organisers",
    description:
      "Increase awareness for your cause, campaigns, and events. Use social media services to support outreach and connect with a wider audience.",
  },
];

const WhoCanBenefit = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative isolate mx-auto flex min-h-[932px] w-full max-w-[1920px] items-center justify-center overflow-hidden bg-black px-5 py-16 sm:px-8 sm:py-20 lg:px-12 2xl:px-[260px]">
      {/* Section Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/childpanel/benefit-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-10 lg:min-h-[565px] lg:flex-row lg:gap-8">
        {/* Left Section */}
        <div className="flex w-full flex-col items-start gap-7 self-start sm:gap-8 lg:w-[520px] lg:shrink-0">
          {/* Heading Content */}
          <div className="flex w-full flex-col items-start">
            {/* Decorative Stars */}
            <div
              aria-hidden="true"
              className="mb-2 flex items-center gap-1 text-[#F5E8D8]">
              {[10, 20, 30, 20, 10].map((size, index) => (
                <span
                  key={index}
                  className="leading-none"
                  style={{ fontSize: `${size}px` }}>
                  ✦
                </span>
              ))}
            </div>

            {/* Badge */}
            <span className="inline-flex h-[28px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 py-[6px] font-sans text-[11px] font-medium leading-none tracking-[0.12em] text-[#FF8A3D]">
              Who can benefit
            </span>

            {/* Main Heading */}
            <h2 className="mt-3 max-w-[420px] font-mono text-[23px] font-medium leading-[140%] tracking-[-0.04em] text-white sm:text-[28px]">
              <span className="text-[#FF8A3D]">Who Can Benefit</span> From Our
              SMM Services?
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-[420px] font-sans text-[13px] font-normal leading-[150%] text-[#D2D2D2] sm:text-[14px]">
              From solo creators to large agencies, our panel serves anyone who
              needs faster, more reliable social media growth at a price that
              makes sense for their budget.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="#contact"
            className="group relative inline-flex h-[52px] w-[160px] items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FE6511]/60 bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] px-6 py-3 font-sans text-[13px] font-semibold text-white shadow-[0px_4px_4px_0px_rgba(255,138,61,0.16),0px_24px_32px_0px_rgba(255,138,61,0.2),inset_0px_1px_4px_2px_rgba(255,237,219,0.35),inset_0px_1px_16px_2px_rgba(255,237,219,0.2)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0px_8px_24px_rgba(255,138,61,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black active:translate-y-0">
            {/* Button Background Image */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0">
              <Image
                src="/images/childpanel/button-bg.png"
                alt=""
                fill
                sizes="160px"
                className="object-cover opacity-40 mix-blend-overlay transition-transform duration-500 group-hover:scale-110"
              />
            </span>

            <span className="relative z-10">Don&apos;t Wait</span>
            <ArrowUpRight
              size={16}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Right Section - Interactive Accordion */}
        <div className="flex w-full flex-col lg:w-[685px] lg:shrink-0">
          {benefits.map((benefit, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={benefit.title}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group relative w-full overflow-hidden transition-all duration-300 ${
                  isActive
                    ? "rounded-[16px] border-b-[0.5px] border-[#8C8C8C] bg-[linear-gradient(94.78deg,#FF8A3D_-10.05%,#C63508_118.93%)] shadow-[0_8px_24px_rgba(255,138,61,0.12)]"
                    : "border-b border-[#8F542E] bg-transparent hover:bg-white/[0.03]"
                }`}>
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  aria-controls={`benefit-description-${index}`}
                  className={`flex w-full items-center justify-between gap-4 text-left transition-all duration-300 ${
                    isActive
                      ? "min-h-[64px] px-5 pt-4 sm:px-8"
                      : "min-h-[68px] px-5 py-5 sm:min-h-[78px] sm:px-8 sm:py-6"
                  }`}>
                  <span className="font-sans text-[13px] font-semibold leading-[150%] text-white transition-colors duration-300 sm:text-[14px]">
                    {benefit.title}
                  </span>

                  {/* Plus / Minus */}
                  <span
                    className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px] transition-all duration-300 ${
                      isActive
                        ? "rotate-0 bg-[#F7F2F2] text-[#C64B19]"
                        : "bg-[#FF8A3D] text-white group-hover:scale-110"
                    }`}>
                    {isActive ? (
                      <Minus size={15} strokeWidth={2.5} />
                    ) : (
                      <Plus size={15} strokeWidth={2.5} />
                    )}
                  </span>
                </button>

                {/* Accordion Description */}
                <div
                  id={`benefit-description-${index}`}
                  aria-hidden={!isActive}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 font-sans text-[11px] font-normal leading-[1.7] text-white sm:px-8 sm:pb-6 sm:text-[12px]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhoCanBenefit;
