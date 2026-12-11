"use client";

import Image from "next/image";
import Link from "next/link";
import { LockKeyhole, ArrowRight } from "lucide-react";

const starSizes = [10, 20, 30, 20, 10];

const AffiliateChildPanel = () => {
  return (
    <section className="relative isolate mx-auto flex min-h-[674px] w-full max-w-[1920px] items-center overflow-hidden bg-black text-white">
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <Image
          src="/images/story/bg-alifited.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Bottom Black Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[180px] bg-gradient-to-t from-black via-black/85 to-transparent sm:h-[230px] lg:h-[280px]"
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center justify-items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,557px)] lg:justify-items-stretch lg:gap-10 lg:px-10 lg:py-20 xl:px-12">
        {/* Left Content */}
        <div className="flex w-full min-w-0 max-w-[560px] flex-col items-center gap-7 text-center sm:gap-8 lg:items-start lg:text-left">
          {/* Heading & Description */}
          <div className="flex w-full min-w-0 flex-col items-center gap-3 lg:items-start">
            {/* Decorative Stars */}
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-1.5 leading-none text-[#F5E8D8] lg:justify-start">
              {starSizes.map((size, idx) => (
                <span
                  key={idx}
                  className="inline-flex animate-pulse items-center justify-center"
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    fontSize: `${size}px`,
                    animationDelay: `${idx * 120}ms`,
                  }}>
                  ✦
                </span>
              ))}
            </div>

            {/* Badge */}
            <span className="w-fit rounded-md border border-[#FF8A3D]/60 bg-[#FF8A3D]/10 px-3 py-1 font-sans text-[10px] font-semibold tracking-[1px] text-[#FF8A3D] transition-colors duration-300 hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/20">
              Affiliate &amp; Child Panel
            </span>

            {/* Main Heading */}
            <h1 className="w-full max-w-[600px] font-mono text-[23px] font-semibold leading-[1.3] text-white sm:text-[28px] md:text-[34px] lg:text-[30px] xl:text-[38px]">
              Want To Earn Money With{" "}
              <span className="text-[#FF8A3D]">Affiliate</span>
              <br className="hidden sm:block" />
              <span className="text-[#FF8A3D]">
                &amp; Child Panel In Bangladesh?
              </span>
            </h1>

            {/* Description */}
            <p className="mt-1 w-full max-w-[510px] font-sans text-[13px] leading-[1.8] text-[#D2D2D2] sm:text-[14px] md:text-[15px]">
              If you&apos;re interested in partnering with us and starting to
              earn through our Affiliate or Child Panel program, this is the
              perfect opportunity for you. We provide high profit margins, a
              private child panel setup, and a super easy earning system — even
              if you have no technical skills.
            </p>

            <p className="w-full max-w-[510px] font-sans text-[13px] leading-[1.8] text-[#D2D2D2] sm:text-[14px] md:text-[15px]">
              Contact Us Now &amp; Start Earning Instantly (Limited Offer).
            </p>
          </div>

          {/* Sign Up Button */}
          <Link
            href="/signup"
            className="group relative inline-flex h-[48px] w-full max-w-[230px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-[9px] border border-[#FFEDDB] bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] px-5 font-sans text-[14px] font-medium text-white shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24px_32px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:brightness-110 hover:shadow-[0px_8px_28px_#FF8A3D70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black active:translate-y-0 active:scale-100 sm:w-fit sm:px-7">
            <LockKeyhole
              size={15}
              className="transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
            />
            Sign Up for Free
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Right Illustration Container */}
        <div className="relative mx-auto w-full max-w-[557px] lg:justify-self-end">
          <div className="relative aspect-[557/586] w-full">
            {/* Background Container */}
            <div
              aria-hidden="true"
              className="absolute left-[11.85%] top-[13.82%] z-0 aspect-square w-[75.22%] rounded-[24px] bg-[linear-gradient(90deg,#D87F16_0%,#FF6B00_50.48%,#82330C_100%)] shadow-[0px_8px_32px_0px_#FF6B0080] transition-transform duration-700 hover:scale-[1.02] sm:rounded-[32px] lg:rounded-[40px]"
            />

            {/* Girl Image */}
            <div className="absolute left-[19.57%] top-0 z-10 h-[85.32%] w-[59.78%] transition-transform duration-700 hover:-translate-y-2">
              <Image
                src="/images/story/girl-img.png"
                alt="Affiliate program representative"
                fill
                priority
                sizes="(max-width: 640px) 60vw, (max-width: 1024px) 50vw, 333px"
                className="object-contain object-bottom drop-shadow-[0px_8px_32px_#FF6B0080]"
              />
            </div>

            {/* Left Bottom Decoration */}
            <div className="absolute -left-[2.87%] top-[51.88%] z-20 aspect-square w-[47.4%] animate-[float_5s_ease-in-out_infinite]">
              <Image
                src="/images/story/left-bottom-icon.png"
                alt=""
                fill
                sizes="(max-width: 640px) 48vw, 264px"
                className="object-contain"
              />
            </div>

            {/* Top Right Decoration */}
            <div className="absolute left-[56.37%] top-[4.61%] z-20 aspect-square w-[40.04%] animate-[float_6s_ease-in-out_infinite]">
              <Image
                src="/images/story/top-right-icon.png"
                alt=""
                fill
                sizes="(max-width: 640px) 40vw, 223px"
                className="-scale-x-100 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AffiliateChildPanel;
