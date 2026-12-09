import { LockKeyhole } from "lucide-react";
import Image from "next/image";

const socialLinks = [
  { src: "/images/facebook.png", alt: "Facebook" },
  { src: "/images/instagram.png", alt: "Instagram" },
  { src: "/images/linkdin.png", alt: "LinkedIn" },
  { src: "/images/spotify.png", alt: "Spotify" },
  { src: "/images/telegram.png", alt: "Telegram" },
  { src: "/images/tiktok.png", alt: "TikTok" },
];

export default function HeroMain() {
  return (
    <section className="relative flex min-h-[960px] w-full flex-col items-center overflow-hidden border-x bg-background pt-[96px] text-foreground transition-colors duration-300">
      {/* Top Gradient */}
      <div className="absolute inset-x-0 top-0 h-[80px] bg-linear-to-r from-[#FF8A3D] via-[#FFB36B] to-[#FF8A3D]" />

      {/* Main Container */}
      <div className="relative isolate grid min-h-[650px] w-full max-w-[1920px] grid-cols-1 gap-10 overflow-hidden px-5 sm:px-8 md:px-12 lg:grid-cols-[minmax(0,654px)_minmax(0,730px)] lg:gap-4 lg:px-16 xl:px-20 2xl:px-[260px]">
        {/* Background Image */}
        <Image
          src="/images/hero-main-bg.png"
          alt="Hero background"
          fill
          priority
          sizes="(min-width: 1920px) 1400px, 100vw"
          className="pointer-events-none z-0 object-cover"
        />

        {/* Linear Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(35,31,32,0)_43.65%,#231F20_90.47%)]" />

        <div className="relative z-[2] grid h-[754px] w-[1400px] grid-cols-2 gap-4">
          {/* Left Section */}
          <div className="relative z-10 flex h-[754px] w-full flex-col justify-center lg:w-[654px]">
            {/* Label */}
            <p className="mb-1 text-[16px] font-semibold tracking-[2px] text-[#FF8A3D]">
              WORLD'S #1 SMM PANEL
            </p>

            <h1 className="font-[family-name:var(--font-poetsen-one)] text-[48px] leading-[120%] font-normal text-foreground">
              World's Best and <br />
              <span className="text-[#FF8A3D]">Cheapest SMM Panel</span>
              <br />
              Services Provider
            </h1>

            {/* Description */}
            <p className="mt-2 max-w-[620px] text-[16px] leading-[1.6] text-muted-foreground sm:text-[18px]">
              4,562+ services across 12 platforms. 2.4M+ orders delivered.
              Starting at <br /> $0.01/1K. Orders begin in 1 minute.
            </p>

            {/* Special Offer */}
            <p className="mt-2 text-[16px] font-medium text-foreground sm:text-[18px]">
              <span className="text-[#FF8A3D]">Special Offer:</span> Deposit
              $100 and get a 5% Bonus instantly.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button className="relative flex h-[56px] w-[206px] items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FE6511]/50 bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 py-3 text-[16px] font-semibold text-black shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB]">
                {/* Background Image */}
                <span
                  className="pointer-events-none absolute inset-0 bg-[url('/images/button-hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-plus-lighter"
                  aria-hidden="true"
                />
                <LockKeyhole className="relative z-10 h-5 w-5 text-white" />
                <span className="relative z-10 text-white">Sign In</span>
              </button>

              <button className="relative h-[56px] w-[200px] rounded-[12px] bg-[linear-gradient(152.14deg,rgba(253,245,166,0.7)_9.96%,rgba(255,138,61,0.7)_100%)] p-px">
                <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[11px] bg-background px-6 py-3 font-semibold text-foreground">
                  <span className="pointer-events-none absolute inset-0 bg-[url('/images/button-hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-plus-lighter" />
                  <span className="relative z-10">Create An Account</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Section */}
          {/* Hero Image */}
          <div className="relative h-[754px] w-[730px] shrink-0">
            {/* Moon Background */}
            <Image
              src="/images/bg-moon.png"
              alt="Moon background"
              width={707}
              height={707}
              className="absolute left-[38px] top-[116px] z-0 h-[707px] w-[707px]"
            />

            {/* Dashboard */}
            <Image
              src="/images/dashboard-image.png"
              alt="Dashboard"
              width={287}
              height={185}
              className="absolute left-3 top-[455px] z-20 h-[195px] w-[297px] rotate-[-13.88deg]"
            />

            {/* Creative Professional */}
            <div className="absolute left-[168px] top-20 z-30 h-[650px] w-[480px] overflow-hidden [clip-path:ellipse(100%_95%_at_50%_0%)]">
              <Image
                src="/images/creative-profession.png"
                alt="Creative professional"
                width={490}
                height={550}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Graph */}
            <Image
              src="/images/bg-bargraph.png"
              alt="Bar graph"
              width={503}
              height={503}
              className="absolute left-[252px] top-[232px] z-40 h-[503px] w-[510px]"
            />

            {/* Inforisen Text */}
            <div className="absolute left-[258px] top-[600px] z-50 flex h-[68px] w-[270px] items-center justify-center gap-[10px] rounded-[20px] bg-white/[8%] px-[28px] py-[20px]">
              <span className="font-[family-name:var(--font-inter)] text-[28px] leading-[100%] font-bold tracking-[0.02em] text-white">
                Inforisen
              </span>
            </div>

            {/* Social Media Section */}
            <div className="absolute bottom-0 left-[165px] z-50 flex h-[108px] w-[490px] items-center justify-center gap-2 rounded-4xl bg-white/[20%]">
              {socialLinks.map((social) => (
                <Image
                  key={social.alt}
                  src={social.src}
                  alt={social.alt}
                  width={70}
                  height={70}
                  className="h-[70px] w-[70px] object-contain"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
