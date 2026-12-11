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
    <section id="home" className="relative scroll-mt-[80px] mx-auto flex min-h-[650px] w-full max-w-[1920px] flex-col items-center overflow-hidden border-x bg-[#141212] text-white transition-colors duration-300 sm:min-h-[760px] lg:h-[940px] lg:min-h-0">
      {/* Top Gradient */}
      <div className="absolute inset-x-0 top-0 z-10 h-[10px] bg-linear-to-r from-[#FF8A3D] via-[#FFB36B] to-[#FF8A3D]" />

      {/* Main Container */}
      <div className="relative isolate min-h-[650px] w-full max-w-[1920px] flex-1 overflow-hidden bg-black px-4 pt-[35px] sm:min-h-[760px] sm:px-8 md:px-12 lg:h-[940px] lg:min-h-0 lg:px-0 lg:pt-0">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/heromain/hero.png"
            alt="Hero background"
            fill
            priority
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />

          {/* Black Overlay */}
          <div className="absolute inset-0 bg-black/55" />

          {/* Main Background Gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(35, 31, 32, 0) 43.65%, #231F20 90.47%)",
            }}
          />
        </div>

        {/* Content Container */}
        <div className="relative z-[2] mx-auto mt-20 grid w-full max-w-[1400px] grid-cols-1 gap-5 sm:gap-3 lg:h-[794px] lg:grid-cols-[654px_730px] lg:gap-4">
          {/* Left Section */}
          <div className="relative z-10 flex min-h-[390px] w-full flex-col justify-center sm:min-h-[450px] lg:h-[754px] lg:min-h-0 lg:w-[654px]">
            {/* Label */}
            <p className="mb-1 text-[12px] font-semibold tracking-[2px] text-[#FF8A3D] transition-all duration-300 hover:tracking-[3px] hover:text-[#FFB36B] sm:text-[14px] lg:text-[16px]">
              WORLD&apos;S #1 SMM PANEL
            </p>

            {/* Heading */}
            <h1 className="font-[family-name:var(--font-poetsen-one)] text-[clamp(26px,6vw,48px)] leading-[120%] font-normal text-white lg:text-[clamp(32px,3.33vw,48px)]">
              World&apos;s Best and <br />
              <span className="inline-block text-[#FF8A3D] transition-all duration-300 hover:translate-x-1 hover:text-[#FFB36B]">
                Cheapest SMM Panel
              </span>
              <br />
              Services Provider
            </h1>

            {/* Description */}
            <p className="mt-2 max-w-[620px] text-[13px] leading-[1.6] text-white/70 transition-colors duration-300 hover:text-white sm:text-[16px] lg:text-[18px]">
              4,562+ services across 12 platforms. 2.4M+ orders delivered.
              Starting at $0.01/1K. Orders begin in 1 minute.
            </p>

            {/* Special Offer */}
            <p className="mt-2 text-[13px] font-medium text-white sm:text-[16px] lg:text-[18px]">
              <span className="text-[#FF8A3D] transition-colors duration-300 hover:text-[#FFB36B]">
                Special Offer:
              </span>{" "}
              Deposit $100 and get a 5% Bonus instantly.
            </p>

            {/* Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-5">
              {/* Sign In */}
              <button
                type="button"
                className="group relative flex h-[46px] w-[160px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FE6511]/50 bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-4 py-2 text-[14px] font-semibold text-black shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_10px_30px_rgba(255,138,61,0.4)] active:translate-y-0 active:scale-[0.97] sm:h-[56px] sm:w-[206px] sm:text-[16px]">
                <span
                  className="pointer-events-none absolute inset-0 bg-[url('/images/button-hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-plus-lighter transition-opacity duration-300 group-hover:opacity-70"
                  aria-hidden="true"
                />

                <LockKeyhole className="relative z-10 h-4 w-4 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-10deg] sm:h-5 sm:w-5" />

                <span className="relative z-10 text-white">Sign In</span>
              </button>

              {/* Create Account */}
              <button
                type="button"
                className="group relative h-[46px] w-[170px] cursor-pointer rounded-[12px] bg-[linear-gradient(152.14deg,rgba(253,245,166,0.45)_9.96%,rgba(255,138,61,0.45)_100%)] p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,138,61,0.2)] active:translate-y-0 active:scale-[0.97] sm:h-[56px] sm:w-[200px]">
                <span className="relative flex h-full w-full items-center justify-center gap-2 overflow-hidden rounded-[11px] bg-[#1C1817] px-3 py-3 text-[13px] font-semibold text-white transition-colors duration-300 group-hover:bg-[#2A201B] sm:px-6 sm:text-[16px]">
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
          <div className="group/hero relative mx-auto h-[330px] w-full max-w-[420px] shrink-0 sm:h-[470px] sm:max-w-[550px] lg:mx-0 lg:h-[754px] lg:w-[730px] lg:max-w-[730px]">
            {/* Moon Background */}
            <Image
              src="/images/heromain/bg-moon.png"
              alt="Moon background"
              width={707}
              height={707}
              className="absolute left-1/2 top-[3%] z-0 h-auto w-[min(82%,360px)] -translate-x-1/2 transition-transform duration-700 group-hover/hero:scale-[1.03] sm:w-[min(90%,500px)] lg:left-[30px] lg:top-[115px] lg:h-[710px] lg:w-[715px] lg:translate-x-0"
            />

            {/* Creative Professional */}
            <div className="absolute left-1/2 top-[5%] z-30 h-[82%] w-[58%] -translate-x-1/2 overflow-hidden [clip-path:ellipse(100%_92%_at_48%_0%)] sm:w-[62%] lg:left-[186px] lg:top-25 lg:h-[665px] lg:w-[440px] lg:translate-x-0">
              <Image
                src="/images/heromain/creative-profession.png"
                alt="Creative professional"
                width={490}
                height={550}
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.04] lg:object-center"
              />
            </div>

            {/* Dashboard */}
            <Image
              src="/images/heromain/dashboard-image.png"
              alt="Dashboard"
              width={287}
              height={185}
              className="absolute left-0 top-[55%] z-20 h-auto w-[34%] rotate-[-13.88deg] transition-all duration-500 hover:z-50 hover:scale-105 hover:rotate-[-10deg] sm:w-[240px] lg:left-3 lg:top-[455px] lg:h-[195px] lg:w-[297px]"
            />

            {/* Graph */}
            <Image
              src="/images/heromain/bg-bargraph.png"
              alt="Bar graph"
              width={503}
              height={503}
              className="absolute left-[32%] top-[30%] z-40 h-auto w-[55%] transition-transform duration-500 hover:scale-105 sm:w-[58%] lg:left-[252px] lg:top-[232px] lg:h-[503px] lg:w-[510px]"
            />

            {/* Inforisen Text */}
            <div className="absolute left-1/2 top-[76%] z-[90] flex h-[42px] w-[170px] -translate-x-1/2 cursor-default items-center justify-center gap-[10px] rounded-[16px] bg-[#FF8A3D]/50 px-3 transition-all duration-300 hover:scale-105 hover:bg-[#FF8A3D]/70 hover:shadow-[0_0_25px_rgba(255,138,61,0.35)] sm:top-[77%] sm:h-[55px] sm:w-[220px] sm:rounded-[20px] lg:left-[258px] lg:top-[590px] lg:h-[68px] lg:w-[270px] lg:translate-x-0 lg:px-[28px]">
              <span className="font-[var(--font-inter)] text-[21px] text-white transition-all duration-300 hover:tracking-wide sm:text-[28px]">
                Inforisen
              </span>
            </div>

            {/* Social Media */}
            <div className="absolute bottom-0 left-1/2 z-50 flex h-[58px] w-[88%] -translate-x-1/2 items-center justify-center gap-2 rounded-4xl bg-white/[6%] transition-all duration-300 hover:border hover:border-white/10 hover:bg-white/[10%] hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] sm:h-[80px] lg:left-[165px] lg:h-[108px] lg:w-[450px] lg:translate-x-0">
              {socialLinks.map((social) => (
                <a
                  key={social.alt}
                  href="#"
                  aria-label={social.alt}
                  className="group/social flex h-full w-[13%] max-w-[55px] items-center justify-center transition-all duration-300 hover:-translate-y-2 hover:scale-110 active:scale-95 sm:max-w-[70px]">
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
