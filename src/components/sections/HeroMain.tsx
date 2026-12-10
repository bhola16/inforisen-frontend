import { ArrowUpRight, LockKeyhole } from "lucide-react";
import Image from "next/image";

const socialLinks = [
  { src: "/images/heromain/facebook.png", alt: "Facebook" },
  { src: "/images/heromain/instagram.png", alt: "Instagram" },
  { src: "/images/heromain/linkdin.png", alt: "LinkedIn" },
  { src: "/images/heromain/spotify.png", alt: "Spotify" },
  { src: "/images/heromain/telegram.png", alt: "Telegram" },
  { src: "/images/heromain/tiktok.png", alt: "TikTok" },
];

export default function HeroMain() {
  return (
    <section className="relative flex min-h-[890px] w-full flex-col items-center overflow-hidden border-x bg-[#141212] text-white transition-colors duration-300 dark:bg-[#141212]">
      {/* Top Gradient */}
      <div className="absolute inset-x-0 top-0 z-10 h-[10px] bg-linear-to-r from-[#FF8A3D] via-[#FFB36B] to-[#FF8A3D]" />

      {/* Main Container - 1920px */}
      <div className="relative isolate min-h-[890px] w-full max-w-[1920px] overflow-hidden bg-[#141212] px-5 pt-[35px] sm:px-8 md:px-12 lg:px-0">
        {/* Background Image & Overlay Wrapper */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/heromain/hero-main-bg.png"
            alt="Hero background"
            fill
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-center opacity-100"
          />

          {/* Light Vertical Gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20, 17, 17, 0.15) 0%, rgba(20, 17, 17, 0.05) 25%, rgba(20, 17, 17, 0.08) 75%, rgba(20, 17, 17, 0.35) 100%)",
            }}
          />
        </div>

        {/* Content Container - 1400px */}
        <div className="relative z-[2] mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-[654px_730px] lg:gap-4">
          {/* Left Section */}
          <div className="relative z-10 flex min-h-[500px] w-full flex-col justify-center lg:h-[754px] lg:min-h-0 lg:w-[654px]">
            {/* Label */}
            <p className="mb-1 text-[16px] font-semibold tracking-[2px] text-[#FF8A3D] transition-all duration-300 hover:tracking-[3px] hover:text-[#FFB36B]">
              WORLD&apos;S #1 SMM PANEL
            </p>

            {/* Heading */}
            <h1 className="font-[family-name:var(--font-poetsen-one)] text-[clamp(32px,3.33vw,48px)] leading-[120%] font-normal text-white">
              World&apos;s Best and <br />
              <span className="inline-block text-[#FF8A3D] transition-all duration-300 hover:translate-x-1 hover:text-[#FFB36B]">
                Cheapest SMM Panel
              </span>
              <br />
              Services Provider
            </h1>

            {/* Description */}
            <p className="mt-2 max-w-[620px] text-[16px] leading-[1.6] text-white/70 transition-colors duration-300 hover:text-white sm:text-[18px]">
              4,562+ services across 12 platforms. 2.4M+ orders delivered.
              Starting at $0.01/1K. Orders begin in 1 minute.
            </p>

            {/* Special Offer */}
            <p className="mt-2 text-[16px] font-medium text-white sm:text-[18px]">
              <span className="text-[#FF8A3D] transition-colors duration-300 hover:text-[#FFB36B]">
                Special Offer:
              </span>{" "}
              Deposit $100 and get a 5% Bonus instantly.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {/* Sign In */}
              <button
                type="button"
                className="group relative flex h-[56px] w-[206px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FE6511]/50 bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 py-2 text-[16px] font-semibold text-black shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_10px_30px_rgba(255,138,61,0.4)] active:translate-y-0 active:scale-[0.97]">
                <span
                  className="pointer-events-none absolute inset-0 bg-[url('/images/button-hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-plus-lighter transition-opacity duration-300 group-hover:opacity-70"
                  aria-hidden="true"
                />
                <LockKeyhole className="relative z-10 h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-10deg]" />
                <span className="relative z-10 text-white">Sign In</span>
              </button>

              {/* Create Account */}
              <button
                type="button"
                className="group relative h-[56px] w-[200px] cursor-pointer rounded-[12px] bg-[linear-gradient(152.14deg,rgba(253,245,166,0.45)_9.96%,rgba(255,138,61,0.45)_100%)] p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,138,61,0.2)] active:translate-y-0 active:scale-[0.97]">
                <span className="relative flex h-full w-full items-center justify-center gap-2 overflow-hidden rounded-[11px] bg-[#1C1817] px-6 py-3 font-semibold text-white transition-colors duration-300 group-hover:bg-[#2A201B]">
                  <span className="pointer-events-none absolute inset-0 bg-[url('/images/button-hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-plus-lighter transition-opacity duration-300 group-hover:opacity-70" />
                  <span className="relative z-10">Create An Account</span>
                  <ArrowUpRight
                    size={17}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="group/hero relative mx-auto h-[520px] w-full max-w-[730px] shrink-0 sm:h-[650px] lg:mx-0 lg:h-[754px] lg:w-[730px]">
            {/* Moon Background */}
            <Image
              src="/images/heromain/bg-moon.png"
              alt="Moon background"
              width={707}
              height={707}
              className="absolute left-1/2 top-[5%] z-0 h-auto w-[min(97%,707px)] -translate-x-1/2 transition-transform duration-700 group-hover/hero:scale-[1.03] lg:left-[38px] lg:top-[116px] lg:h-[707px] lg:w-[707px] lg:translate-x-0"
            />

            {/* Dashboard */}
            <Image
              src="/images/heromain/dashboard-image.png"
              alt="Dashboard"
              width={287}
              height={185}
              className="absolute left-0 top-[58%] z-20 h-auto w-[40%] rotate-[-13.88deg] transition-all duration-500 hover:z-50 hover:scale-105 hover:rotate-[-10deg] sm:w-[297px] lg:left-3 lg:top-[455px] lg:h-[195px] lg:w-[297px]"
            />

            {/* Creative Professional */}
            <div className="absolute left-1/2 top-[8%] z-30 h-[80%] w-[66%] -translate-x-1/2 overflow-hidden [clip-path:ellipse(100%_95%_at_50%_0%)] lg:left-[168px] lg:top-20 lg:h-[650px] lg:w-[480px] lg:translate-x-0">
              <Image
                src="/images/heromain/creative-profession.png"
                alt="Creative professional"
                width={490}
                height={550}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>

            {/* Graph */}
            <Image
              src="/images/heromain/bg-bargraph.png"
              alt="Bar graph"
              width={503}
              height={503}
              className="absolute left-[32%] top-[32%] z-40 h-auto w-[60%] transition-transform duration-500 hover:scale-105 lg:left-[252px] lg:top-[232px] lg:h-[503px] lg:w-[510px]"
            />

            {/* Inforisen Text */}
            <div className="absolute left-1/2 top-[80%] z-[90] flex h-[55px] w-[220px] -translate-x-1/2 cursor-default items-center justify-center gap-[10px] rounded-[20px] bg-[#FF8A3D]/50 px-4 transition-all duration-300 hover:scale-105 hover:bg-[#FF8A3D]/70 hover:shadow-[0_0_25px_rgba(255,138,61,0.35)] lg:left-[258px] lg:top-[590px] lg:h-[68px] lg:w-[270px] lg:translate-x-0 lg:px-[28px]">
              <span className="font-[var(--font-inter)] text-[28px] text-white transition-all duration-300 hover:tracking-wide">
                Inforisen
              </span>
            </div>

            {/* Social Media */}
            <div className="absolute bottom-0 left-1/2 z-50 flex h-[80px] w-[90%] -translate-x-1/2 items-center justify-center gap-2 rounded-4xl bg-white/[6%] transition-all duration-300 hover:border hover:border-white/10 hover:bg-white/[10%] hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] sm:h-[108px] lg:left-[165px] lg:h-[108px] lg:w-[450px] lg:translate-x-0">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href="#"
                  aria-label={social.alt}
                  className="group/social flex h-full w-[13%] max-w-[70px] items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:scale-110 active:scale-95">
                  <Image
                    src={social.src}
                    alt={social.alt}
                    width={80}
                    height={80}
                    className="h-auto w-full object-contain transition-all duration-300 group-hover/social:drop-shadow-[0_0_10px_rgba(255,138,61,0.7)]"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
