import { LockKeyhole } from "lucide-react";
import Image from "next/image";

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

        {/* Left Section */}
        <div className="relative z-10 flex w-full flex-col justify-center lg:w-[654px]">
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
            <span className="text-[#FF8A3D]">Special Offer:</span> Deposit $100
            and get a 5% Bonus instantly.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button className="relative flex h-[56px] w-[206px] items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FE6511]/50 bg-linear-to-b from-[#FF8A3D] to-[#FE6511] px-6 py-3 text-[16px] font-semibold text-black shadow-[0px_4px_4px_0px_#FF8A3D29,0px_24.72px_32.26px_0px_#FF8A3D33,inset_0px_1px_4px_2px_#FFEDDB,inset_0px_1px_16px_2px_#FFEDDB]">
              {/* Background Image */}
              <span
                className="pointer-events-none absolute  inset-0 bg-[url('/images/button-hero-bg.png')] bg-cover bg-center opacity-40 mix-blend-plus-lighter"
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
        <div className="relative z-10 min-h-[500px] w-full lg:h-[650px] lg:min-h-0 lg:w-[730px]">
          {/* Add right-side content here */}
        </div>
      </div>
    </section>
  );
}
