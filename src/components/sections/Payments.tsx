import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const paymentIcons = [
  {
    name: "American Express",
    src: "/images/payments/amex.png",
    positionClass: "top-[12%] left-[21%] sm:left-[23%]",
  },
  {
    name: "Mastercard",
    src: "/images/payments/mastercard.png",
    positionClass: "top-[12%] right-[21%] sm:right-[23%]",
  },
  {
    name: "NexusPay",
    src: "/images/payments/nexuspay.png",
    positionClass: "top-[36%] left-1/2 -translate-x-1/2",
  },
  {
    name: "bKash",
    src: "/images/payments/bkash.png",
    positionClass: "top-[55%] left-[29%] sm:left-[32%]",
  },
  {
    name: "Nagad",
    src: "/images/payments/nagad.png",
    positionClass: "top-[55%] right-[29%] sm:right-[32%]",
  },
  {
    name: "Visa",
    src: "/images/payments/visa.png",
    positionClass: "top-[67%] left-[8%] sm:left-[12%]",
  },
  {
    name: "Upay",
    src: "/images/payments/upay.png",
    positionClass: "top-[67%] right-[8%] sm:right-[12%]",
  },
  {
    name: "UnionPay",
    src: "/images/payments/union-pay.png",
    positionClass: "top-[83%] left-1/2 -translate-x-1/2",
  },
];

const PaymentMethods = () => {
  return (
    <section className="relative mx-auto max-w-[1920px] overflow-hidden bg-black text-white">
      {/* Main 1920px Screen Container */}
      <div className="relative mx-auto flex w-full max-w-[1920px] flex-col items-center justify-center bg-[url('/images/palenservices/main-bg.jpg')] bg-cover bg-center bg-no-repeat px-5 py-16 sm:px-8 lg:px-0">
        {/* Content Container: 1400px x 843px */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between lg:min-h-[843px]">
          {/* Top Header & CTA Block */}
          <div className="flex w-full flex-col items-center text-center">
            {/* 5 Decorative Stars */}
            <div className="flex items-center justify-center gap-1">
              {[10, 20, 30, 20, 10].map((size, index) => (
                <span
                  key={index}
                  className="flex items-center justify-center leading-none text-white/80 transition-all duration-300 hover:scale-125 hover:text-[#FF8A3D]"
                  style={{ fontSize: `${size}px` }}>
                  ✦
                </span>
              ))}
            </div>

            {/* Payment Methods Badge */}
            <div className="mt-2 inline-flex h-[28px] min-w-[161px] items-center justify-center gap-[10px] rounded-[8px] border border-[#FF8A3D]/30 bg-[#1A130F] px-[16px] py-[6px] text-[11px] font-medium leading-none tracking-wide text-[#FF8A3D] transition-all duration-300 hover:border-[#FF8A3D] hover:bg-[#FF8A3D]/10 hover:shadow-[0_0_18px_rgba(255,138,61,0.2)]">
              Payment Methods
            </div>

            {/* Heading */}
            <h2 className="mt-4 w-full max-w-[597px] font-mono text-[22px] font-medium leading-[140%] tracking-[-0.04em] sm:text-[28px]">
              <span className="block text-[#FF8A3D] transition-colors duration-300 hover:text-[#FFB36B]">
                10+ Payment Methods Available
              </span>
              <span className="block text-white transition-colors duration-300 hover:text-[#FFB36B]">
                For International User and Local Users
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3 w-full max-w-[673px] text-[13px] font-medium leading-[150%] tracking-[0px] text-[#D2D2D2] transition-colors duration-300 hover:text-white sm:text-[14px]">
              Visa, Mastercard, American Express, UnionPay, bKash, Nagad,
              Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB,
              CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all
              accepted. Every transaction is verified through Pay Station and
              EPS gateways.
            </p>

            {/* Create An Account Button */}
            <div className="mt-7 mb-10 flex justify-center">
              <button
                type="button"
                className="group inline-flex h-[56px] w-[224px] cursor-pointer items-center justify-center gap-[8px] rounded-[12px] border border-[#FFB36B] bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-[28px] py-[12px] text-[14px] font-semibold text-white shadow-[0_4px_4px_rgba(255,138,61,0.16),0_24.72px_32.26px_rgba(255,138,61,0.2),inset_0_1px_4px_2px_#FFEDDB,inset_0_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_8px_18px_rgba(255,138,61,0.35),0_24px_35px_rgba(255,138,61,0.25)] active:translate-y-0 active:scale-[0.97]">
                <span className="transition-transform duration-300 group-hover:translate-x-[-2px]">
                  Create An Account
                </span>
                <ArrowUpRight
                  size={17}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </div>

          {/* Payment Methods Orbit Container */}
          <div className="group/orbit mt-8 relative flex h-[340px] w-full max-w-[1400px] items-center justify-center sm:h-[440px] lg:mt-0 lg:h-[524px]">
            <Image
              src="/images/payments/bg-payments.jpeg"
              alt="Payment methods orbit rings"
              fill
              priority
              className="pointer-events-none select-none object-contain object-center transition-transform duration-700 group-hover/orbit:scale-[1.02]"
            />

            {/* Floating Payment Icons */}
            {paymentIcons.map((item) => (
              <div
                key={item.name}
                title={item.name}
                className={`group/icon absolute ${item.positionClass} flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-white p-1 shadow-[0_0_24px_rgba(255,255,255,0.45)] transition-all duration-300 ease-out hover:z-20 hover:-translate-y-2 hover:scale-125 hover:bg-[#FFF8F1] hover:shadow-[0_0_15px_rgba(255,138,61,0.7),0_0_35px_rgba(255,138,61,0.4)] active:scale-110 sm:h-[32px] sm:w-[32px] sm:p-1 lg:h-12 lg:w-12 lg:p-1`}>
                <Image
                  src={item.src}
                  alt={item.name}
                  width={64}
                  height={64}
                  sizes="64px"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover/icon:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;
