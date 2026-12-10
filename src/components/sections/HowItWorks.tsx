import { ArrowUpRight, LockKeyhole } from "lucide-react";
import Image from "next/image";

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
  return (
    <section className="relative mt-0  max-w-[1920px] mx-auto overflow-hidden border-0 bg-[#141212] text-white transition-colors duration-300 dark:bg-[#141212]">
      {/* Main Screen Container - 1920px */}
      <div className="relative mx-auto min-h-[1205px] w-full max-w-[1920px] overflow-hidden bg-[#141212] dark:bg-[#141212]">
        {/* Page Gradient Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/20 via-black/45 to-black/75"
          aria-hidden="true"
        />

        {/* Main Content Container - 1400px, Centered */}
        <div className="relative z-50 isolate mx-auto flex min-h-[1150px] w-full max-w-[1400px] flex-col items-center gap-[60px] px-5 pt-0 sm:px-8 lg:gap-[10px] lg:px-8">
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

          {/* Heading Container */}
          <div className="relative z-10 mt-15 flex w-full flex-col items-center gap-3 text-center">
            {/* Decorative Stars */}
            <div className="flex items-center justify-center gap-1 text-white transition-transform duration-500 hover:scale-110">
              {[10, 20, 30, 20, 10].map((size, index) => (
                <span
                  key={index}
                  className="flex items-center justify-center leading-none transition-all duration-300 hover:text-[#FF8A3D] hover:scale-125"
                  style={{ fontSize: `${size}px` }}>
                  ✦
                </span>
              ))}
            </div>

            {/* Section Badge */}
            <span className="rounded-[6px] border border-[#FF8A3D]/50 bg-[#231F20] px-3 py-[5px] text-[12px] font-semibold leading-[100%] tracking-[0.15em] text-[#FF8A3D] transition-all duration-300 hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/10 hover:shadow-[0_0_18px_rgba(255,138,61,0.2)]">
              How does SMM Panel Work?
            </span>

            {/* Main Heading */}
            <h2 className="flex w-full max-w-[675px] flex-col text-center font-mono text-[28px] font-medium leading-[140%] tracking-[-0.04em] text-white transition-transform duration-300 hover:-translate-y-1">
              <span>Want To Start Placing Orders On Our Panel?</span>
              <span className="text-[#FF8A3D] transition-colors duration-300 hover:text-[#FFB36B]">
                Follow These Easy Steps.
              </span>
            </h2>
          </div>

          {/* Steps Grid */}
          <div className="relative z-10 mt-10 grid w-full grid-cols-1 gap-x-[66px] gap-y-[52px] lg:grid-cols-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative isolate flex h-[234px] w-full flex-col items-start gap-6 overflow-visible rounded-[20px] border border-[#8C704F]/70 bg-[#231F20] px-6 py-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#FF8A3D]/80 hover:shadow-[0_12px_35px_rgba(255,138,61,0.13)] sm:px-10 sm:py-8">
                {/* Card Background Image */}
                <div
                  className="pointer-events-none absolute inset-0 z-0 rounded-[20px] bg-[url('/images/howitworks/bg-abstract.png')] bg-repeat bg-left-top opacity-40 transition-opacity duration-500 group-hover:opacity-70"
                  aria-hidden="true"
                />

                {/* Step Number */}
                <span className="absolute -left-[17px] top-[30px] z-20 flex h-[28px] min-w-[30px] items-center justify-center rounded-r-[4px] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-1 text-[14px] font-semibold text-white shadow-[0_2px_8px_rgba(255,138,61,0.3)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_3px_15px_rgba(255,138,61,0.55)]">
                  {step.number}
                </span>

                {/* Card Content */}
                <div className="relative z-10 flex w-full flex-col gap-3">
                  <h3 className="text-[20px] font-semibold leading-[1.4] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#FFB36B]">
                    {step.title}
                  </h3>

                  <p className="max-w-[530px] text-[13px] font-medium leading-[1.5] text-[#D2D2D2] transition-colors duration-300 group-hover:text-white">
                    {step.description}
                  </p>
                </div>

                {/* Card Button */}
                <button
                  type="button"
                  className={`group/button relative z-10 inline-flex h-[56px] items-center justify-center gap-2 rounded-[12px] border px-7 py-3 text-[14px] font-semibold transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.97] ${
                    step.primary
                      ? "border-[#FFB36B] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_12px_24px_rgba(255,138,61,0.2),inset_0_1px_16px_2px_rgba(255,237,219,0.45)] hover:brightness-110 hover:shadow-[0_8px_28px_rgba(255,138,61,0.35)]"
                      : "border-[#C8A15D]/80 bg-transparent text-[#FF8A3D] hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/10 hover:shadow-[0_6px_20px_rgba(255,138,61,0.12)]"
                  }`}>
                  {step.icon && (
                    <LockKeyhole
                      size={14}
                      className="transition-transform duration-300 group-hover/button:rotate-[-8deg] group-hover/button:scale-110"
                    />
                  )}
                  <span>{step.button}</span>
                </button>
              </div>
            ))}
          </div>

          {/* Get Started Button */}
          <div className="relative z-10 mt-10 flex w-full justify-center">
            <button
              type="button"
              className="group inline-flex h-[56px] w-[170px] items-center justify-center gap-2 rounded-[12px] border border-[#FFB36B] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-7 py-3 text-[14px] font-semibold text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_24px_32px_rgba(255,138,61,0.2),inset_0_1px_16px_2px_rgba(255,237,219,0.45)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_8px_30px_rgba(255,138,61,0.4)] active:translate-y-0 active:scale-[0.97]">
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
