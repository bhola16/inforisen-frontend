"use client";

import Image from "next/image";
import Link from "next/link";
import { LockKeyhole, ArrowRight } from "lucide-react";

const starSizes = [10, 20, 30, 20, 10];

const AffiliateChildPanel = () => {
  return (
    <section className="relative isolate mx-auto flex min-h-[674px] w-full max-w-[1920px] items-center overflow-hidden bg-black text-white">
      {/* Vector Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[400px] w-[900px] -translate-x-1/2 opacity-80 sm:h-[400px] sm:w-[1100px] lg:left-[374px] lg:h-[601px] lg:w-[1286px] lg:translate-x-0"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, #000 45%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, #000 45%, transparent 100%)",
        }}>
        <Image
          src="/images/childpanel/vector.png"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 1286px"
          className="object-contain"
        />
      </div>

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <Image
          src="/images/childpanel/bg-alifited.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Bottom Black Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[180px] bg-gradient-to-t from-black via-black/85 to-transparent sm:h-[230px] lg:h-[280px]"
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:px-0 lg:py-16">
        {/* Left Content */}
        <div className="flex w-full max-w-[520px] flex-col items-start gap-7 sm:gap-8">
          {/* Heading & Description */}
          <div className="flex w-full flex-col gap-2">
            {/* Decorative Stars */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 leading-none text-[#F5E8D8]">
              {starSizes.map((size, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center justify-center"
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
            <span className="w-fit rounded-md border border-[#FF8A3D]/60 bg-[#FF8A3D]/10 px-3 py-1 font-sans text-[10px] font-semibold tracking-[1px] text-[#FF8A3D]">
              Affiliate &amp; Child Panel
            </span>

            {/* Main Heading */}
            <h1 className="font-mono text-[22px] font-semibold leading-[1.35] text-white sm:text-[26px] md:text-[30px] lg:text-[28px] xl:text-[32px]">
              Want To Earn Money With{" "}
              <span className="text-[#FF8A3D]">Affiliate</span>
              <br className="hidden sm:block" />
              <span className="text-[#FF8A3D]">
                &amp; Child Panel In Bangladesh?
              </span>
            </h1>

            {/* Description */}
            <p className="mt-1 max-w-[510px] font-sans text-[13px] font-normal leading-[1.7] text-[#D2D2D2] sm:text-[14px]">
              If you&apos;re interested in partnering with us and starting to
              earn through our Affiliate or Child Panel program, this is the
              perfect opportunity for you. We provide high profit margins, a
              private child panel setup, and a super easy earning system — even
              if you have no technical skills.
            </p>

            <p className="font-sans text-[13px] font-normal leading-[1.7] text-[#D2D2D2] sm:text-[14px]">
              Contact Us Now &amp; Start Earning Instantly (Limited Offer).
            </p>
          </div>

          {/* Sign Up Button */}
          <Link
            href="/signup"
            className="group relative inline-flex h-[48px] items-center justify-center gap-2 overflow-hidden rounded-[9px] border border-[#FFEDDB] bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] px-7 font-sans text-[14px] font-medium text-white shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0px_8px_20px_#FF8A3D55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black active:translate-y-0">
            <LockKeyhole
              size={15}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            Sign Up for Free
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Right Illustration */}
        <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:justify-end">
          <Image
            src="/images/childpanel/client-logo.png"
            alt="Affiliate and Child Panel"
            width={600}
            height={500}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 520px"
            className="h-auto w-full max-w-[520px] object-contain transition-transform duration-500 hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  );
};

export default AffiliateChildPanel;
