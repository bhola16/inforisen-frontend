import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const stats = [
  {
    title: "Total Active Users",
    value: "13,485",
    icon: "/images/herostats/total-active-users.png",
  },
  {
    title: "Total Services",
    value: "4,298",
    icon: "/images/herostats/total-services.png",
  },
  {
    title: "Total Users",
    value: "13,590",
    icon: "/images/herostats/total-users.png",
  },
  {
    title: "Total Orders",
    value: "13,90,199",
    icon: "/images/herostats/total-orders.png",
  },
  {
    title: "Total Completed Orders",
    value: "11,09,869",
    icon: "/images/herostats/total-completed-orders.png",
  },
  {
    title: "Total Ticket",
    value: "10,561",
    icon: "/images/herostats/total-tickets.png",
  },
];

export default function HeroStats() {
  return (
    <section className="relative mx-auto flex w-full max-w-[1920px] flex-col items-center overflow-hidden bg-black text-white transition-colors duration-300">
      {/* First Container - Global Leader in SMM (1920px x 395px, bg-black, px-260px, py-80px) */}
      <div className="relative flex min-h-[395px] w-full max-w-[1920px] items-center justify-center bg-black px-5 py-12 transition-colors duration-300 sm:px-8 md:px-12 lg:h-[395px] lg:px-16 lg:py-[80px] 2xl:px-[260px]">
        {/* Inner Content Container */}
        <div className="relative flex w-full max-w-[1400px] items-center justify-center">
          {/* Bottom Left Star */}
          <Image
            src="/images/herostats/star.png"
            alt=""
            width={18}
            height={18}
            className="pointer-events-none absolute -bottom-6 left-0 z-0 h-auto w-[18px] opacity-80 transition-all duration-500 hover:rotate-45 hover:scale-125"
          />

          {/* Right Star */}
          <Image
            src="/images/herostats/star.png"
            alt=""
            width={18}
            height={18}
            className="pointer-events-none absolute right-0 top-[25%] z-0 h-auto w-[18px] opacity-80 transition-all duration-500 hover:rotate-45 hover:scale-125"
          />

          {/* Top Star */}
          <Image
            src="/images/herostats/star.png"
            alt=""
            width={18}
            height={18}
            className="pointer-events-none absolute -top-6 left-[52%] z-0 h-auto w-[18px] opacity-80 transition-all duration-500"
          />

          {/* Main Content Container - 1400px with 231px gap on 2xl */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10 2xl:grid-cols-[584.5px_584.5px] 2xl:gap-[231px]">
            {/* Left Content */}
            <div className="flex w-full min-w-0 flex-col items-start">
              {/* Badge */}
              <div className="group relative inline-flex">
                <span className="inline-flex rounded-md border border-[#FF8A3D]/25 bg-[#1A130F] px-3 py-1 text-[12px] font-medium tracking-wide text-[#E08A52] transition-all duration-300 group-hover:border-[#FF8A3D]/70 group-hover:bg-[#FF8A3D]/10 group-hover:text-[#FFB36B] group-hover:shadow-[0_0_15px_rgba(255,138,61,0.15)]">
                  Global Leader in SMM
                </span>

                <Image
                  src="/images/herostats/star.png"
                  alt=""
                  width={15}
                  height={15}
                  className="pointer-events-none absolute -bottom-1 -left-3 z-0 h-auto w-[15px] rotate-[5deg] opacity-80 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125"
                />
              </div>

              {/* Heading */}
              <h2 className="mt-3 font-[family-name:var(--font-poetsen-one)] text-[32px] leading-[1.2] text-[#FF8A3D] transition-all duration-300 hover:translate-x-1 hover:text-[#FFB36B] sm:text-[34px]">
                #1 Global Growth Platform
              </h2>

              {/* Description */}
              <p className="mt-3 max-w-[460px] text-[20px] font-semibold leading-[1.35] text-white transition-colors duration-300 hover:text-[#FFB36B] sm:text-[26px]">
                Join us today, and let&apos;s take your social media expertise
                to the next{" "}
                <span className="relative inline-block">
                  level!
                  <Image
                    src="/images/herostats/star.png"
                    alt=""
                    width={40}
                    height={40}
                    className="pointer-events-none absolute left-1.5 top-full z-0 h-auto w-[40px] -translate-y-1/2 opacity-60 transition-all duration-500 hover:rotate-45"
                  />
                </span>
              </p>
            </div>

            {/* Right Content */}
            <div className="flex min-h-[96px] w-full max-w-[530px] min-w-0 flex-col items-start gap-5">
              <p className="w-full text-[16px] leading-[1.7] text-white/75 transition-colors duration-300 hover:text-white">
                We started as a wholesale SMM panel built for resellers. We grew
                into a platform trusted by creators, agencies, and brands across
                20+ countries, with one dashboard, fast delivery, and pricing{" "}
                <span className="relative inline-block">
                  that
                  <Image
                    src="/images/herostats/star.png"
                    alt=""
                    width={30}
                    height={30}
                    className="pointer-events-none absolute bottom-[-15px] left-1/2 z-0 h-auto w-[30px] -translate-x-1/2 opacity-70"
                  />
                </span>{" "}
                actually leaves room for profit.
              </p>

              {/* Get In Touch Button (matches Starting Prices button) */}
              <div className="relative inline-flex flex-col items-center">
                <button
                  type="button"
                  className="group relative inline-flex h-[56px] w-[176px] shrink-0 cursor-pointer items-center justify-center gap-[8px] overflow-hidden rounded-[12px] px-[28px] py-[12px] text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_12px_35px_rgba(255,138,61,0.55)] active:translate-y-0 active:scale-95"
                  style={{
                    opacity: 1,
                    background:
                      "linear-gradient(180deg, #FF8A3D 0%, #FE6511 100%)",
                    boxShadow:
                      "0px 4px 4px 0px #FF8A3D29, 0px 24.72px 32.26px 0px #FF8A3D33, inset 0px 1px 4px 2px #FFEDDB, inset 0px 1px 16px 2px #FFEDDB",
                  }}>
                  {/* Masked Gradient Border Layer */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-[12px]"
                    style={{
                      padding: "1px",
                      background:
                        "linear-gradient(180deg, rgba(254, 101, 17, 0.5) 0%, rgba(255, 138, 61, 0.5) 100%), radial-gradient(63.87% 50% at 52.08% 100%, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />

                  {/* button-bg.png: Scale Tile, Opacity 40%, Blend Plus lighter */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                      backgroundImage: "url('/images/herostats/button-bg.png')",
                      backgroundRepeat: "repeat",
                      backgroundSize: "auto",
                      opacity: 0.4,
                      mixBlendMode: "plus-lighter",
                    }}
                  />

                  <span className="relative z-20 whitespace-nowrap">
                    Get In Touch
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="relative z-20 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>

                <Image
                  src="/images/herostats/star.png"
                  alt=""
                  width={30}
                  height={30}
                  className="pointer-events-none absolute bottom-[-15px] left-1/2 z-0 h-auto w-[30px] -translate-x-1/2 opacity-70 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Container - Full 1920px x 672px with star-bg.png background */}
      <div className="relative flex min-h-[500px] w-full max-w-[1920px] flex-col items-center justify-center gap-[10px] overflow-hidden bg-[#000000] px-5 pb-5 pt-10 transition-colors duration-300 sm:px-8 md:px-12 lg:h-[672px] lg:px-16 lg:pb-[20px] lg:pt-12 2xl:px-[260px]">
        {/* Full 1920px Background Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full">
          <Image
            src="/images/herostats/star-bg.png"
            alt=""
            fill
            sizes="1920px"
            className="h-full w-full object-cover object-center opacity-100"
          />
        </div>

        {/* Second Content Container: 1401px width, 519px height, gap 60px */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1401px] flex-col items-center gap-[60px] lg:min-h-[519px]">
          {/* Cards Container: 1401px width, 403px height, gap 31px */}
          <div className="grid w-full max-w-[1401px] grid-cols-1 gap-[31px] sm:grid-cols-2 lg:min-h-[403px] lg:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="group relative flex h-[186px] w-full min-w-0 cursor-default flex-col items-center justify-center overflow-hidden rounded-[12px] border border-[#68442D]/70 bg-[#171514]/95 px-4 shadow-[inset_0_1px_5px_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#FF8A3D] hover:shadow-[0_12px_35px_rgba(255,138,61,0.18),inset_0_1px_5px_rgba(255,255,255,0.08)]">
                {/* Card Orange Glow */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,138,61,0.35),transparent_55%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,138,61,0.25),transparent_50%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Card Icon */}
                <Image
                  src={stat.icon}
                  alt=""
                  width={50}
                  height={50}
                  className="relative z-10 mb-3 h-[36px] w-[36px] object-contain transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-125 group-hover:drop-shadow-[0_0_12px_rgba(255,138,61,0.5)]"
                />

                {/* Card Title */}
                <p className="relative z-10 text-center text-[16px] font-medium text-white/70 transition-colors duration-300 group-hover:text-white sm:text-[18px]">
                  {stat.title}
                </p>

                {/* Card Value */}
                <p className="relative z-10 mt-1 text-center text-[26px] font-bold leading-tight text-[#FF8A3D] transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFB36B] sm:text-[24px]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Starting Prices Button: 280px x 56px, padding 12px 24px, gap 8px, radius 12px */}
          <button
            type="button"
            className="group relative inline-flex h-[56px] w-full max-w-[280px] shrink-0 cursor-pointer items-center justify-center gap-[8px] overflow-hidden rounded-[12px] px-[24px] py-[12px] text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_12px_35px_rgba(255,138,61,0.55)] active:translate-y-0 active:scale-95 sm:w-[280px]"
            style={{
              opacity: 1,
              background: "linear-gradient(180deg, #FF8A3D 0%, #FE6511 100%)",
              boxShadow:
                "0px 4px 4px 0px #FF8A3D29, 0px 24.72px 32.26px 0px #FF8A3D33, inset 0px 1px 4px 2px #FFEDDB, inset 0px 1px 16px 2px #FFEDDB",
            }}>
            {/* Masked Gradient Border Layer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-[12px]"
              style={{
                padding: "1px",
                background:
                  "linear-gradient(180deg, rgba(254, 101, 17, 0.5) 0%, rgba(255, 138, 61, 0.5) 100%), radial-gradient(63.87% 50% at 52.08% 100%, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            {/* button-bg.png: Scale Tile, Opacity 40%, Blend Plus lighter */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundImage: "url('/images/herostats/button-bg.png')",
                backgroundRepeat: "repeat",
                backgroundSize: "auto",
                opacity: 0.4,
                mixBlendMode: "plus-lighter",
              }}
            />

            <span className="relative z-20 whitespace-nowrap">
              Starting Prices
            </span>
            <ArrowUpRight
              size={17}
              className="relative z-20 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
