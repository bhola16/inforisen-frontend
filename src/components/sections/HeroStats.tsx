import Image from "next/image";
import Link from "next/link";
import { Poetsen_One } from "next/font/google";
import { Geist } from "next/font/google";

const poetsenOne = Poetsen_One({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  subsets: ["latin"],
});

const socialLinks = [
  { name: "Facebook", src: "/images/facebook.png" },
  { name: "Instagram", src: "/images/instagram.png" },
  { name: "LinkedIn", src: "/images/linkdin.png" },
  { name: "Spotify", src: "/images/spotify.png" },
  { name: "Telegram", src: "/images/telegram.png" },
  { name: "TikTok", src: "/images/tiktok.png" },
];

export default function HeroMain() {
  return (
    <section
      className={`${geist.className} relative isolate mx-auto min-h-[873px] w-full max-w-[1920px] overflow-hidden bg-[#231F20] text-white lg:min-h-[960px]`}>
      {/* Main background */}
      <Image
        src="/images/hero-main-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />

      {/* Background overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/30 via-transparent to-black/20" />

      {/* Main content: 1400px */}
      <div className="relative mx-auto flex w-full max-w-[1400px] items-center px-5 pb-12 pt-16 sm:px-8 lg:min-h-[960px] lg:px-0 lg:py-0">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[654px_730px] lg:gap-4">
          {/* LEFT SIDE */}
          <div className="relative z-40 flex w-full items-center lg:h-[754px]">
            <div className="w-full max-w-[654px]">
              {/* Label */}
              <div className="mb-[14px] flex h-[28px] w-fit items-center rounded-[7px] border border-[#A75E30]/70 bg-[#201815]/90 px-[13px]">
                <span className="text-[11px] font-medium tracking-[1.2px] text-[#FF914D]">
                  World&apos;s #1 SMM PANEL
                </span>
              </div>

              {/* Heading */}
              <h1
                className={`${poetsenOne.className} max-w-[600px] text-[clamp(34px,3.1vw,48px)] leading-[1.2]`}>
                World&apos;s Best and
                <span className="block text-[#FF8A3D]">Cheapest SMM Panel</span>
                <span className="block">Services Provider</span>
              </h1>

              {/* Description */}
              <div className="mt-[18px] max-w-[570px] space-y-[10px] text-[15px] leading-[1.55] text-[#E0DEDE]">
                <p>
                  4,562+ services across 12 platforms. 2.4M+ orders delivered.
                  Starting at $0.01/1K. Orders begin in 1 minute.
                </p>

                <p>Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
              </div>

              {/* Buttons */}
              <div className="mt-[34px] flex flex-wrap gap-[18px]">
                {/* Sign In */}
                <Link
                  href="/sign-in"
                  className="flex h-[56px] w-[206px] items-center justify-center gap-[9px] rounded-[10px] border border-white/80 text-[15px] font-semibold text-white shadow-[inset_0_0_12px_rgba(255,255,255,0.65),0_5px_24px_rgba(255,111,37,0.35)] transition hover:brightness-110"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.5), transparent 65%), linear-gradient(110deg,#FE6511,#FF8A3D), url('/images/button-hero-bg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[15px] w-[15px]"
                    aria-hidden="true">
                    <rect x="5" y="10" width="14" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                  Sign In
                </Link>

                {/* Create Account */}
                <Link
                  href="/sign-up"
                  className="h-[56px] w-[206px] rounded-[10px] p-[1px] transition hover:brightness-125"
                  style={{
                    background: "linear-gradient(110deg,#FDF5A6,#FF8A3D)",
                  }}>
                  <span
                    className="flex h-full w-full items-center justify-center rounded-[9px] text-[15px] font-semibold text-white"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(10,10,10,.3),rgba(10,10,10,.3)),url('/images/button-hero-bg.png')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}>
                    Create An Account
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: 730 × 754 */}
          <div className="relative mx-auto aspect-[730/754] w-full max-w-[730px] overflow-visible lg:mx-0 lg:h-[754px] lg:aspect-auto">
            {/* 1. Moon background */}
            <Image
              src="/images/bg-moon.png"
              alt=""
              width={517}
              height={517}
              priority
              className="absolute bottom-[64px] left-1/2 z-0 h-auto w-[70.82%] -translate-x-1/2 object-contain"
            />

            {/* 2. Dashboard */}
            <Image
              src="/images/dashboard-image.png"
              alt="Analytics dashboard"
              width={288}
              height={188}
              className="absolute left-[3.5%] top-[49%] z-10 h-auto w-[39.38%] object-contain"
            />

            {/* 3. Creative professional */}
            <Image
              src="/images/creative-profession.png"
              alt="Digital marketing professional"
              width={510}
              height={601}
              priority
              className="absolute bottom-[90px] right-[12%] z-20 h-auto w-[62%] object-contain"
            />

            {/* 4. Bar graph */}
            <Image
              src="/images/bg-bargraph.png"
              alt=""
              width={503}
              height={503}
              className="absolute bottom-[65px] right-[1%] z-30 h-auto w-[68.9%] object-contain"
            />

            {/* 5. Inforisen + Social media */}
            <div className="absolute bottom-0 right-0 z-40 flex w-full flex-col items-center">
              {/* Inforisen text: transparent background */}
              <div className="relative z-10 -mb-[34px] flex h-[68px] w-[319px] max-w-[85%] shrink-0 items-center justify-center">
                <span className="text-[28px] font-bold leading-none tracking-[0.02em] text-white">
                  Inforisen
                </span>
              </div>

              {/* Social media panel */}
              <div className="flex aspect-[542/128] w-full max-w-[542px] items-center justify-center rounded-[17px] border border-white/[0.08] bg-white/[0.07] px-[10px] shadow-xl backdrop-blur-md">
                <div className="flex w-full items-center justify-center gap-[8px]">
                  {socialLinks.map((social) => (
                    <div
                      key={social.name}
                      title={social.name}
                      className="relative aspect-square w-[14.76%] shrink-0 transition-transform duration-200 hover:-translate-y-1">
                      <Image
                        src={social.src}
                        alt={social.name}
                        fill
                        sizes="80px"
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
