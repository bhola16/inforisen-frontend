"use client";

import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";

const rectangles = [
  {
    id: "rec1",
    width: 85.07301450393153,
    height: 842.5504269065245,
    top: "-206px",
    left: "23px",
  },
  {
    id: "rec2",
    width: 85.07301450393153,
    height: 842.5504269065245,
    top: "-170px",
    left: "157px",
  },
  {
    id: "rec3",
    width: 85.07301450393153,
    height: 842.5504269065245,
    top: "-156.22px",
    left: "290px",
  },
  {
    id: "rec4",
    width: 167.19346854147108,
    height: 1159.6187907474848,
    top: "-472px",
    left: "481.96px",
  },
  {
    id: "rec5",
    width: 312.5979963463538,
    height: 842.5504269065245,
    top: "-247px",
    left: "738px",
  },
  {
    id: "rec6",
    width: 146.5981008197413,
    height: 842.5504269065245,
    top: "-280.39px",
    left: "1153px",
  },
  {
    id: "rec7",
    width: 50.19931863919461,
    height: 842.5504269065245,
    top: "-204px",
    left: "1335px",
  },
  {
    id: "rec8",
    width: 150.86641142673616,
    height: 774.8230699955423,
    top: "-131px",
    left: "1429px",
  },
];

const starSizes = [10, 20, 30, 20, 10];

const AffiliateChildPanel = () => {
  return (
    <section className="relative mx-auto flex min-h-[674px] w-full max-w-[1920px] items-center overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          width: "1285.72314453125px",
          height: "651.302734375px",
          top: "0.7px",
          left: "374px",
          opacity: 1,
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, #000 45%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, #000 45%, transparent 100%)",
        }}>
        <Image
          src="/images/childpanel/vector.png"
          alt=""
          width={1286}
          height={651}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Decorative Rectangles (Flipped angle + Slightly increased light & glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        {rectangles.map((rect) => (
          <div
            key={rect.id}
            className="absolute"
            style={{
              width: `${rect.width}px`,
              height: `${rect.height}px`,
              top: rect.top,
              left: rect.left,
              opacity: 0.62,
              transform: "rotate(25.32deg) scaleX(-1)",
              transformOrigin: "top center",
              background:
                "linear-gradient(180deg, rgba(255, 138, 61, 0.14) 0%, rgba(255, 138, 61, 0.03) 55%, rgba(255, 138, 61, 0) 80%)",
              boxShadow: "0 0 28px rgba(255, 138, 61, 0.08)",
              backdropFilter: "blur(80px)",
              WebkitBackdropFilter: "blur(80px)",
            }}
          />
        ))}
      </div>

      {/* Bottom Black Fade Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[280px] bg-gradient-to-t from-black via-black/85 to-transparent"
      />

      {/* Main Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:px-0 lg:py-0">
        {/* Left Content */}
        <div className="flex w-full max-w-[520px] flex-col items-start gap-8">
          {/* Heading & Description */}
          <div className="flex w-full flex-col gap-2">
            {/* Decorative Stars (10, 20, 30, 20, 10) */}
            <div className="flex items-center gap-1.5 leading-none text-[#F5E8D8]">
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
            <h1 className="font-mono text-[22px] font-semibold leading-[1.35] text-white sm:text-[28px]">
              Want To Earn Money With{" "}
              <span className="text-[#FF8A3D]">Affiliate</span>
              <br />
              <span className="text-[#FF8A3D]">
                &amp; Child Panel In Bangladesh?
              </span>
            </h1>

            {/* Description */}
            <p className="mt-1 font-sans text-[13px] font-normal leading-[1.6] text-[#D2D2D2]">
              If you&apos;re interested in partnering with us and starting to
              earn through our Affiliate or Child Panel program, this is the
              perfect opportunity for you. We provide high profit margins, a
              private child panel setup, and a super easy earning system — even
              if you have no technical skills.
            </p>

            <p className="font-sans text-[13px] font-normal leading-[1.6] text-[#D2D2D2]">
              Contact Us Now &amp; Start Earning Instantly (Limited Offer).
            </p>
          </div>

          {/* Sign Up Button */}
          <Link
            href="/signup"
            className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[9px] border border-[#FFEDDB] bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] px-7 font-sans text-[14px] font-medium text-white shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110">
            <LockKeyhole size={15} />
            Sign Up for Free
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
            className="h-auto w-full max-w-[520px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default AffiliateChildPanel;
