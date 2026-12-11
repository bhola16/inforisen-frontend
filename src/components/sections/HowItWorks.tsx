"use client";

import { ArrowUpRight, LockKeyhole } from "lucide-react";
import Image from "next/image";

import { useState } from "react";

const steps = [
  {
    number: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    button: "Sign Up Now",
    primary: true,
    icon: true,
  },
  {
    number: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    button: "Check Payment Methods",
  },
  {
    number: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    button: "Check Our Service",
  },
  {
    number: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    button: "Sign Up Now",
  },
  {
    number: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    button: "Sign Up Now",
  },
];

export default function HowItWorks() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  return (
    <section className="relative mx-auto mt-0 w-full max-w-[1920px] overflow-hidden border-0 bg-[#141212] text-white transition-colors duration-300 dark:bg-[#141212]">
      <div className="relative mx-auto min-h-0 w-full max-w-[1920px] overflow-hidden bg-[#141212] pb-14 sm:pb-16 lg:min-h-[1205px] lg:pb-0 dark:bg-[#141212]">
        {/* Page Gradient Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/20 via-black/45 to-black/75"
          aria-hidden="true"
        />

        {/* Main Content */}
        <div className="relative z-50 isolate mx-auto flex min-h-0 w-full max-w-[1400px] flex-col items-center gap-8 px-4 pt-0 sm:gap-10 sm:px-6 md:px-8 lg:min-h-[1150px] lg:gap-[10px] lg:px-8">
          {/* World Background */}
          <div className="pointer-events-none absolute inset-0 z-0 transition-transform duration-700">
            <Image
              src="/images/howitworks/bg-world.png"
              alt=""
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-contain object-center opacity-100 transition-opacity duration-500"
            />
          </div>

          {/* Heading */}
          <div className="relative z-10 mt-10 flex w-full flex-col items-center gap-3 text-center sm:mt-12 lg:mt-15">
            <div className="flex items-center justify-center gap-1 text-white transition-transform duration-500 hover:scale-110">
              {[10, 20, 30, 20, 10].map((size, index) => (
                <span
                  key={index}
                  className="flex items-center justify-center leading-none transition-all duration-300 hover:scale-125 hover:text-[#FF8A3D]"
                  style={{ fontSize: `${size}px` }}>
                  ✦
                </span>
              ))}
            </div>

            <span className="rounded-[6px] border border-[#FF8A3D]/50 bg-[#231F20] px-2.5 py-[5px] text-[10px] font-semibold leading-[100%] tracking-[0.12em] text-[#FF8A3D] transition-all duration-300 hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/10 hover:shadow-[0_0_18px_rgba(255,138,61,0.2)] sm:px-3 sm:text-[12px] sm:tracking-[0.15em]">
              How does SMM Panel Work?
            </span>

            <h2 className="flex w-full max-w-[675px] flex-col text-center font-mono text-[21px] font-medium leading-[1.4] tracking-[-0.04em] text-white transition-transform duration-300 hover:-translate-y-1 sm:text-[25px] lg:text-[28px]">
              <span>Want To Start Placing Orders On Our Panel?</span>
              <span className="text-[#FF8A3D] transition-colors duration-300 hover:text-[#FFB36B]">
                Follow These Easy Steps.
              </span>
            </h2>
          </div>

          {/* Steps Grid */}
          <div className="relative z-10 mt-2 grid w-full grid-cols-1 justify-items-stretch gap-x-[66px] gap-y-5 sm:mt-4 sm:gap-y-6 lg:mt-10 lg:grid-cols-2 lg:justify-items-start lg:gap-y-[52px]">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative isolate flex min-h-[190px] w-full max-w-[340px] flex-col items-start gap-4 overflow-visible rounded-[14px] border border-[#8C704F]/70 bg-[#231F20] px-5 py-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#FF8A3D]/80 hover:shadow-[0_12px_35px_rgba(255,138,61,0.13)] sm:min-h-[205px] sm:w-[85%] sm:max-w-[380px] sm:gap-5 sm:rounded-[16px] sm:px-6 sm:py-6 lg:h-[234px] lg:min-h-0 lg:w-[667px] lg:max-w-full lg:gap-6 lg:rounded-[20px] lg:px-10 lg:py-8">
                {/* Card Background */}
                <div
                  className="pointer-events-none absolute inset-0 z-0 rounded-[14px] bg-[url('/images/howitworks/bg-abstract.png')] bg-left-top bg-repeat opacity-40 transition-opacity duration-500 group-hover:opacity-70 sm:rounded-[16px] lg:rounded-[20px]"
                  aria-hidden="true"
                />

                {/* Step Number */}
                <span className="absolute -left-[12px] top-5 z-20 flex h-[25px] min-w-[26px] items-center justify-center rounded-r-[4px] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-1 text-[12px] font-semibold text-white shadow-[0_2px_8px_rgba(255,138,61,0.3)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_3px_15px_rgba(255,138,61,0.55)] sm:-left-[15px] sm:top-6 sm:h-[27px] sm:min-w-[28px] sm:text-[13px] lg:-left-[17px] lg:top-[30px] lg:h-[28px] lg:min-w-[30px] lg:text-[14px]">
                  {step.number}
                </span>

                {/* Card Content */}
                <div className="relative z-10 flex w-full flex-col gap-2 sm:gap-3">
                  <h3 className="text-[17px] font-semibold leading-[1.4] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#FFB36B] sm:text-[19px] lg:text-[20px]">
                    {step.title}
                  </h3>

                  <p className="max-w-[530px] text-[12px] font-medium leading-[1.5] text-[#D2D2D2] transition-colors duration-300 group-hover:text-white sm:text-[13px]">
                    {step.description}
                  </p>
                </div>

                <button
                  type="button"
                  onMouseEnter={() => setHoveredButton(step.number)}
                  onMouseLeave={() => setHoveredButton(null)}
                  onFocus={() => setHoveredButton(step.number)}
                  onBlur={() => setHoveredButton(null)}
                  className={`group/button relative z-10 inline-flex min-h-[42px] items-center justify-center gap-2 overflow-hidden rounded-[9px] border px-4 py-2 text-[11px] font-semibold transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.97] sm:min-h-[48px] sm:rounded-[10px] sm:px-5 sm:text-[12px] lg:h-[56px] lg:min-h-0 lg:rounded-[12px] lg:px-7 lg:py-3 lg:text-[14px] ${
                    step.primary
                      ? "border-[#FFB36B] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_12px_24px_rgba(255,138,61,0.2),inset_0_1px_16px_2px_rgba(255,237,219,0.45)] hover:brightness-110 hover:shadow-[0_8px_28px_rgba(255,138,61,0.35)]"
                      : "border-[#C8A15D]/80 bg-transparent text-[#FF8A3D] hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/10 hover:shadow-[0_6px_20px_rgba(255,138,61,0.12)]"
                  }`}>
                  {/* Button Background Image */}
                  {(step.number !== "I" ||
                    hoveredButton === null ||
                    hoveredButton === "I") && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0"
                      style={{
                        backgroundImage:
                          "url('/images/herostats/button-bg.png')",
                        backgroundRepeat: "repeat",
                        backgroundSize: "auto",
                        opacity: 0.4,
                        mixBlendMode: "plus-lighter",
                      }}
                    />
                  )}

                  {step.icon && (
                    <LockKeyhole
                      size={14}
                      className="relative z-10 transition-transform duration-300 group-hover/button:rotate-[-8deg] group-hover/button:scale-110"
                    />
                  )}
                  <span className="relative z-10">{step.button}</span>
                </button>
              </div>
            ))}
          </div>

          {/* Get Started Button */}
          <div className="relative z-10 mt-2 flex w-full justify-center sm:mt-4 lg:mt-10">
            <button
              type="button"
              className="group inline-flex h-[46px] w-[150px] items-center justify-center gap-2 rounded-[10px] border border-[#FFB36B] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-5 py-2 text-[12px] font-semibold text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_24px_32px_rgba(255,138,61,0.2),inset_0_1px_16px_2px_rgba(255,237,219,0.45)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_8px_30px_rgba(255,138,61,0.4)] active:translate-y-0 active:scale-[0.97] sm:h-[50px] sm:w-[160px] sm:text-[13px] lg:h-[56px] lg:w-[170px] lg:rounded-[12px] lg:px-7 lg:py-3 lg:text-[14px]">
              <span>Get Started</span>
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
