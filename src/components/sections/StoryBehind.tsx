"use client";

import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";

const starSizes = [10, 20, 30, 20, 10];

const StoryBehind = () => {
  return (
    <section className="relative isolate mx-auto flex min-h-[750px] w-full max-w-[1920px] items-center justify-center overflow-hidden bg-black px-5 py-16 text-white sm:px-8 sm:py-20 lg:h-[705px] lg:min-h-0 lg:px-12 lg:py-0">
      {/* Section Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/story/story-bg.png"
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
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-12 lg:h-[580px] lg:flex-row lg:gap-8">
        {/* Left Content */}
        <div className="flex w-full max-w-[520px] shrink-0 flex-col items-center gap-6 text-center sm:gap-7 lg:items-start lg:gap-8 lg:text-left">
          {/* Heading Content */}
          <div className="flex w-full flex-col items-center lg:items-start">
            {/* Decorative Stars */}
            <div
              aria-hidden="true"
              className="mb-2 flex items-center gap-1 text-[#F5E8D8]">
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
            <span className="inline-flex h-[28px] w-fit items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 py-[6px] font-sans text-[12px] font-semibold leading-none tracking-[0.15em] text-[#FF8A3D]">
              SMM Panel Services Provider
            </span>

            {/* Main Heading */}
            <h2 className="mt-3 font-mono text-[23px] font-medium leading-[140%] tracking-[-0.04em] text-white sm:text-[26px] lg:text-[28px]">
              The Story Behind <span className="text-[#FF8A3D]">Inforisen</span>
            </h2>

            {/* Story Description */}

            <div className="mt-3 flex w-full flex-col gap-2 text-center font-sans text-[13px] font-medium leading-[150%] text-[#D2D2D2] sm:text-[14px] lg:text-left">
              <p>
                Inforisen started in 2020 after our founder experienced
                overpriced panels, frequent scams, slow delivery, and poor
                refunds firsthand. So we built what the market was missing.
              </p>

              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+
                orders across 20+ countries, including the USA, UK, India,
                Thailand, Philippines, and Nigeria. We never ask for your
                password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>

              <p>
                We exist because resellers, creators, and businesses deserve a
                panel they can actually trust.
              </p>
            </div>
          </div>

          {/* Sign Up Button */}
          <Link
            href="/#signup"
            className="group relative inline-flex h-[56px] w-[203px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FFEDDB]/60 bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] px-7 py-3 font-sans text-[13px] font-semibold text-white shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0px_8px_24px_#FF8A3D55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black active:translate-y-0">
            {/* Button Background Image */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0">
              <Image
                src="/images/childpanel/button-bg.png"
                alt=""
                fill
                sizes="203px"
                className="object-cover opacity-40 mix-blend-plus-lighter transition-transform duration-500 group-hover:scale-110"
              />
            </span>

            {/* Button Content */}
            <LockKeyhole
              size={14}
              className="relative z-10 transition-transform duration-300 group-hover:scale-110"
            />

            <span className="relative z-10 whitespace-nowrap">
              Sign Up for Free
            </span>
          </Link>
        </div>

        {/* Right Illustration */}
        <div className="relative flex w-full max-w-[550px] shrink-0 items-center justify-center lg:h-[580px] lg:w-[639px]">
          <Image
            src="/images/story/b-ring.png"
            alt="Inforisen Bitcoin illustration"
            width={639}
            height={580}
            priority
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 75vw, 639px"
            className="h-auto w-full max-w-[500px] object-contain transition-transform duration-500 hover:scale-[1.02] lg:max-w-[639px]"
          />
        </div>
      </div>
    </section>
  );
};

export default StoryBehind;
