"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const platforms = [
  { name: "Facebook", icon: "/images/palenservices/facebook.png" },
  { name: "Instagram", icon: "/images/palenservices/instagram.png" },
  { name: "YouTube", icon: "/images/palenservices/youtube.png" },
  { name: "LinkedIn", icon: "/images/palenservices/linkedin.png" },
  { name: "X (Twitter)", icon: "/images/palenservices/x.png" },
  { name: "TikTok", icon: "/images/palenservices/tiktok.png" },
  { name: "Telegram", icon: "/images/palenservices/telegram.png" },
  { name: "Spotify", icon: "/images/palenservices/spotify.png" },
  { name: "Sound Cloud", icon: "/images/palenservices/soundcloud.png" },
  { name: "Threads", icon: "/images/palenservices/threads.png" },
  { name: "Discord", icon: "/images/palenservices/discord.png" },
  { name: "Traffic", icon: "/images/palenservices/traffic.png" },
  { name: "Shopee", icon: "/images/palenservices/shopee.png" },
];

const PanelServices = () => {
  const [hoveredPlatform, setHoveredPlatform] = useState<number | null>(null);

  return (
    <section className="relative mx-auto mt-16 w-full max-w-[1920px] overflow-x-clip bg-[#141212] pb-[50px] text-white transition-colors duration-300 sm:mt-20 lg:mt-24 lg:h-[1340px] lg:w-[1920px] lg:pb-[50px]">
      {/* Main 1920px Background Image & Gradient */}
     
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[url('/images/palenservices/bg-main.png')] bg-cover bg-center bg-no-repeat opacity-100 mix-blend-luminosity sm:bg-[length:180%_auto] lg:bg-[length:100%_auto]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/20 via-black/45 to-black/75"
        aria-hidden="true"
      />

      {/* Second Container: w-1400px, h-1285px, top-0 */}
      <div
        className="relative z-10 isolate mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-10 px-4 opacity-100 sm:px-6 md:px-8 lg:top-0 lg:h-[1285px] lg:w-[1400px] lg:gap-[80px] lg:px-0"
        style={{ opacity: 1 }}>
        {/* Top Gradient Line */}
        <div
          className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, #FF7700 50%, rgba(0, 0, 0, 0) 100%)",
            boxShadow: "0px 4px 16px 0px #C8A15D",
          }}
          aria-hidden="true"
        />

        {/* Bottom Gradient Line */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[1px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, #FF7700 50%, rgba(0, 0, 0, 0) 100%)",
            boxShadow: "0px 4px 16px 0px #C8A15D",
          }}
          aria-hidden="true"
        />

        {/* Top Content: Heading + Platforms + Featured Service Card */}
        <div className="flex w-full flex-col items-center gap-8 sm:gap-10 lg:gap-[40px]">
          {/* Heading Container */}
          <div className="relative flex w-full max-w-[885px] flex-col items-center gap-2 text-center sm:gap-3">
            {/* Decorative Stars */}
            <div className="flex items-center justify-center gap-1 transition-transform duration-500 hover:scale-110">
              {[10, 20, 30, 20, 10].map((size, index) => (
                <span
                  key={index}
                  className="flex items-center justify-center leading-none text-white/80 transition-colors duration-300 hover:text-[#FF8A3D]"
                  style={{ fontSize: `${size}px` }}>
                  ✦
                </span>
              ))}
            </div>

            {/* Badge */}
            <span className="rounded-md border border-[#FF8A3D]/30 bg-[#1A130F] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FF8A3D] transition-all duration-300 hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/10 hover:shadow-[0_0_15px_rgba(255,138,61,0.2)]">
              SMM Panel Services
            </span>

            {/* Heading */}
            <h1 className="w-full max-w-[879px] text-center font-mono text-[23px] font-medium leading-[1.4] tracking-[-0.04em] text-white transition-all duration-300 hover:-translate-y-[2px] sm:text-[28px] md:text-[32px] lg:text-[28px] xl:text-[36px]">
              Our Affordable{" "}
              <span className="text-[#FF8A3D] transition-colors duration-300 hover:text-[#FFB36B]">
                SMM Panel Services
              </span>{" "}
              for Your Brand Success
            </h1>

            {/* Description */}
            <p className="w-full max-w-[650px] text-[12px] leading-[1.7] text-[#D2D2D2] transition-colors duration-300 hover:text-white sm:text-[13px] md:text-[14px]">
              Our social media marketing panel services cover every major
              platform at prices starting at $0.01. Resellers, creators, and
              businesses use our panel to grow their follower base, increase
              engagement, and drive conversations without overspending on social
              media marketing.
            </p>
          </div>

          {/* Platforms and Service Card Container */}
          <div className="flex w-full flex-col gap-8 sm:gap-10 lg:gap-[48px]">
            {/* Social Platform Buttons */}
            <div className="grid w-full grid-cols-2 justify-items-stretch gap-2.5 min-[420px]:grid-cols-3 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:flex lg:flex-wrap lg:justify-center">
              {platforms.map((platform, index) => {
                const isActive = index === 0 && hoveredPlatform === null;
                const isHovered = hoveredPlatform === index;

                return (
                  <button
                    key={platform.name}
                    type="button"
                    onMouseEnter={() => setHoveredPlatform(index)}
                    onMouseLeave={() => setHoveredPlatform(null)}
                    onFocus={() => setHoveredPlatform(index)}
                    onBlur={() => setHoveredPlatform(null)}
                    className={`group relative isolate flex h-[48px] min-w-0 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-[10px] border px-2 text-[12px] font-semibold leading-[1.5] text-[#F7F2F2] transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.97] sm:h-[52px] sm:gap-2 sm:rounded-[12px] sm:px-3 sm:text-[14px] lg:h-[56px] lg:w-[186px] lg:shrink-0 lg:gap-2 lg:px-6 lg:text-[16px] ${
                      isActive || isHovered
                        ? "border-[#FFB36B] shadow-[0_8px_28px_rgba(255,138,61,0.45)]"
                        : "border-[#8C704F]/70"
                    }`}>
                    {/* Orange Background */}
                    <span
                      className={`pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#FFAD70] to-[#F66F28] transition-opacity duration-300 ${
                        isActive || isHovered ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />

                    {/* Tiled Background */}
                    <span
                      className="pointer-events-none absolute inset-0 z-[1] scale-100 bg-[url('/images/palenservices/bg-image.png')] bg-left-top bg-repeat opacity-40 mix-blend-plus-lighter transition-opacity duration-300 group-hover:opacity-70"
                      aria-hidden="true"
                    />

                    {/* Button Content */}
                    <span className="relative z-10 flex min-w-0 items-center justify-center gap-1.5 sm:gap-2">
                      <Image
                        src={platform.icon}
                        alt={platform.name}
                        width={24}
                        height={24}
                        className="h-5 w-5 shrink-0 object-contain transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:h-6 sm:w-6"
                      />
                      <span className="truncate whitespace-nowrap">
                        {platform.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Featured Service Card */}
            <div className="group/card relative isolate flex w-full flex-col items-center overflow-hidden rounded-[12px] border border-[#8C704F]/70 bg-black/40 p-4 transition-all duration-500 hover:border-[#FF8A3D]/80 hover:shadow-[0_12px_40px_rgba(255,138,61,0.12)] sm:p-6 md:p-8 lg:h-[530px] lg:flex-row lg:items-center lg:gap-0 lg:rounded-[20px] lg:p-0">
              {/* Tiled Background Image Overlay */}
              <div
                className="pointer-events-none absolute inset-0 z-0 scale-100 bg-[url('/images/palenservices/bg-image.png')] bg-left-top bg-repeat opacity-40 mix-blend-plus-lighter transition-opacity duration-500 group-hover/card:opacity-60"
                aria-hidden="true"
              />

              {/* Inner Content Container */}
              <div className="relative z-10 flex w-full flex-col items-center gap-8 lg:ml-[40px] lg:h-[499px] lg:w-[1260px] lg:shrink-0 lg:flex-row lg:items-center lg:gap-[80px]">
                {/* Left Image Container */}
                <div className="relative mx-auto h-[499px] w-full max-w-[580px] shrink-0 lg:mx-0 lg:h-[499px] lg:w-[580px] lg:max-w-none">
                  {/* Subtract Background */}
                  <Image
                    src="/images/palenservices/subtract.png"
                    alt="Orange background shape"
                    width={440}
                    height={306}
                    className="absolute left-[100.82px] top-[161px] z-0 h-[306px] w-[440px] rounded-[12px] object-fill"
                  />

                  {/* Love Image */}
                  <Image
                    src="/images/palenservices/smm-love.png"
                    alt="Love reaction"
                    width={230}
                    height={230}
                    className="absolute left-[11px] top-[65px] z-20 -rotate-[0.5deg] object-contain"
                  />

                  {/* Facebook Image */}
                  <Image
                    src="/images/palenservices/smm-facebook.png"
                    alt="Facebook"
                    width={199}
                    height={202}
                    className="absolute left-[373.82px] top-[71px] z-30 h-[202px] w-[199px] object-contain"
                  />

                  {/* Rocket Image */}
                  <Image
                    src="/images/palenservices/smm-rocket.png"
                    alt="Rocket illustration"
                    width={200}
                    height={200}
                    className="absolute left-[400px] top-[288px] z-30 h-[200px] w-[200px] -rotate-[1.06deg] object-contain"
                  />

                  {/* Bottom Left Image */}
                  <Image
                    src="/images/palenservices/smm-left-bottom.png"
                    alt="Target illustration"
                    width={297}
                    height={297}
                    className="absolute -left-[7px] top-[240px] z-20 h-[267px] w-[267px] object-contain"
                  />

                  {/* Girl Image */}
                  <Image
                    src="/images/palenservices/smm-girl-img.png"
                    alt="Creative professional"
                    width={325}
                    height={467}
                    className="absolute left-[125px] top-0 z-[90] h-[467px] w-[325px] object-contain"
                  />
                </div>

                {/* Right Description Container */}
                <div className="relative flex w-full flex-col items-start gap-5 py-5 sm:gap-6 sm:py-6 lg:h-[232px] lg:w-[600px] lg:shrink-0 lg:gap-[32px] lg:py-0">
                  {/* Description */}
                  <div className="flex w-full flex-col gap-3">
                    <h2 className="text-[19px] font-semibold leading-[1.5] text-[#FF8A3D] transition-colors duration-300 group-hover/card:text-[#FFB36B] sm:text-[22px] md:text-[24px]">
                      Best SMM Panel for Facebook
                    </h2>

                    <p className="text-[13px] font-medium leading-[1.7] text-[#D2D2D2] transition-colors duration-300 group-hover/card:text-white sm:text-[14px] md:text-[16px]">
                      Use our Facebook SMM panel customized advertising and
                      engagement methods to extend your reach and drive
                      meaningful conversations on Facebook. It&apos;s essential
                      to choose a reputable and trustworthy provider that
                      prioritizes security and adheres to best practices to
                      ensure the safety of your accounts.
                    </p>
                  </div>

                  {/* Facebook Service Button */}
                  <button
                    type="button"
                    className="group inline-flex h-[50px] w-full max-w-[250px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#FFB36B] bg-[url('/images/palenservices/bg-image.png'),linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] bg-cover bg-center bg-blend-overlay px-5 py-3 text-[13px] font-semibold text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_24px_32px_rgba(255,138,61,0.2),inset_0_1px_16px_2px_rgba(255,237,219,0.45)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_8px_30px_rgba(255,138,61,0.35)] active:translate-y-0 active:scale-[0.98] sm:h-[56px] sm:text-[14px]">
                    <span>Our Facebook Service</span>
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* View More Services Button */}
        <div className="flex w-full justify-center">
          <button
            type="button"
            className="group inline-flex h-[50px] w-full max-w-[298px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#FFB36B] bg-[url('/images/palenservices/bg-image.png'),linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] bg-cover bg-center bg-blend-overlay px-5 py-3 text-[13px] font-semibold text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_24px_32px_rgba(255,138,61,0.2),inset_0_1px_16px_2px_rgba(255,237,219,0.45)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_8px_30px_rgba(255,138,61,0.35)] active:translate-y-0 active:scale-[0.98] sm:h-[56px] sm:text-[14px]">
            <span>View More Services &amp; Prices</span>
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PanelServices;
