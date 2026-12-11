"use client";

import Image from "next/image";

const countries = [
  {
    country: "USA",
    title: "Best SMM Panel in the USA",
    side: "left",
    top: "0px",
    description:
      "YouTube dominates social media growth in the US market. Covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
  },
  {
    country: "India",
    title: "Best SMM Panel in India",
    side: "right",
    top: "180px",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    country: "Bangladesh",
    title: "Best SMM Panel in Bangladesh",
    side: "left",
    top: "360px",
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladesh's retailers, creators, and businesses can instantly fund their SMM accounts and place orders across all major platforms without payment friction.",
  },
  {
    country: "UK",
    title: "Best SMM Panel in the UK",
    side: "right",
    top: "540px",
    description:
      "Facebook remains the dominant platform for UK businesses and brands. Providers target likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
  },
];

const flags = [
  { name: "USA", src: "/images/testimonial/usa.png" },
  { name: "India", src: "/images/testimonial/india.png" },
  { name: "Bangladesh", src: "/images/testimonial/bangladesh.png" },
  { name: "UK", src: "/images/testimonial/england.png" },
];

function CountryCard({
  title,
  description,
  side,
}: {
  title: string;
  description: string;
  side: "left" | "right";
}) {
  const isLeft = side === "left";

  return (
    <div className="relative w-full max-w-[597px]">
      {/* Outer Fading Bracket Frame (Desktop Timeline Side) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-y-[16px] hidden lg:block ${
          isLeft
            ? "-right-[16px] left-[62%] rounded-tr-[24px] rounded-br-[24px] border-t-[4px] border-r-[4px] border-b-[4px] border-[#C99B63]/80 [mask-image:linear-gradient(to_left,black_55%,transparent_100%)]"
            : "-left-[16px] right-[62%] rounded-tl-[24px] rounded-bl-[24px] border-t-[4px] border-l-[4px] border-b-[4px] border-[#C99B63]/80 [mask-image:linear-gradient(to_right,black_55%,transparent_100%)]"
        }`}
      />

      {/* Inner Card Border & Surface */}
      <div
        className={`relative w-full rounded-tl-[16px] rounded-bl-[16px] bg-gradient-to-br from-[#FDF5A6]/60 to-[#FF8A3D]/60 p-[1px] ${
          isLeft
            ? "lg:rounded-tl-none lg:rounded-bl-none lg:rounded-tr-[16px] lg:rounded-br-[16px]"
            : "lg:rounded-tl-[16px] lg:rounded-bl-[16px]"
        }`}>
        <div
          className={`flex min-h-[180px] flex-col justify-center gap-[10px] rounded-tl-[15px] rounded-bl-[15px] bg-[#171412]/95 p-6 sm:p-8 lg:min-h-[202px] lg:p-10 ${
            isLeft
              ? "lg:rounded-tl-none lg:rounded-bl-none lg:rounded-tr-[15px] lg:rounded-br-[15px]"
              : "lg:rounded-tl-[15px] lg:rounded-bl-[15px]"
          }`}>
          <h3 className="text-[15px] font-semibold leading-[150%] text-[#FF8A3D]">
            {title}
          </h3>

          <p className="text-[12px] font-medium leading-[1.6] text-[#D2D2D2]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

const Countries = () => {
  return (
    <section className="relative mx-auto w-full max-w-[1920px] overflow-hidden bg-black text-white">
      {/* Main Content Container */}
      <div className="relative mx-auto flex min-h-[1250px] w-full max-w-[1920px] flex-col items-center overflow-hidden px-5 py-20 sm:px-8 lg:px-12">
        {/* Background Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(100.36%_268.79%_at_100.36%_99.16%,rgba(255,138,61,0.3)_0%,rgba(0,0,0,0)_50%,rgba(255,138,61,0.3)_100%)]" />

        {/* Header Content */}
        <div className="relative z-10 flex w-full max-w-[885px] flex-col items-center gap-2 text-center">
          {/* Decorative Stars */}
          <div className="flex items-center justify-center gap-[2px] text-white">
            {[10, 16, 22, 16, 10].map((size, index) => (
              <span
                key={index}
                className="leading-none"
                style={{ fontSize: `${size}px` }}>
                ✦
              </span>
            ))}
          </div>

          {/* Badge */}
          <div className="inline-flex h-[28px] min-w-[127px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 text-[11px] font-semibold tracking-[0.12em] text-[#FF8A3D]">
            SMM Panel Provider
          </div>

          {/* Heading */}
          <h2 className="font-mono text-[22px] font-medium leading-[140%] tracking-[-0.04em] sm:text-[28px]">
            Best SMM Panel Provider{" "}
            <span className="text-[#FF8A3D]">By Countries</span>
          </h2>

          {/* Description */}
          <p className="max-w-[585px] text-[12px] font-medium leading-[150%] text-[#D2D2D2] sm:text-[14px]">
            The best SMM panel provider by country varies based on specific
            needs and preferences, but several stand out in key regions
          </p>
        </div>

        {/* Desktop Country Timeline */}
        <div className="relative z-10 mt-[70px] hidden h-[780px] w-full max-w-[1320px] lg:block">
          {/* Central Vertical Line (connects exact center of top dot at 101px to bottom dot at 641px) */}
          <div className="absolute left-1/2 top-[101px] h-[540px] w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#FF8A3D] via-[#FDF5A6] to-[#FF8A3D]" />

          {countries.map((country) => {
            const isLeft = country.side === "left";

            return (
              <div
                key={country.country}
                className={`absolute flex w-[calc(50%-62px)] max-w-[597px] items-center ${
                  isLeft ? "left-0 justify-end" : "right-0 justify-start"
                }`}
                style={{ top: country.top }}>
                {/* Country Card with Outer Bracket */}
                <CountryCard
                  title={country.title}
                  description={country.description}
                  side={country.side as "left" | "right"}
                />

                {/* Horizontal Dotted Connector */}
                <div
                  className={`absolute top-1/2 z-10 w-[48px] -translate-y-1/2 border-t-[2px] border-dotted border-[#FDF5A6]/80 ${
                    isLeft ? "right-[-62px]" : "left-[-62px]"
                  }`}
                />

                {/* Orange Timeline Dot */}
                <div
                  className={`absolute top-1/2 z-20 h-[20px] w-[20px] -translate-y-1/2 rounded-full bg-[#FF8A3D] shadow-[0_0_12px_rgba(255,138,61,0.6)] ${
                    isLeft ? "right-[-72px]" : "left-[-72px]"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Timeline (< lg) */}
        <div className="relative z-10 mt-12 flex w-full max-w-[650px] flex-col gap-6 pl-9 sm:pl-12 lg:hidden">
          {/* Left Vertical Line running from first dot center to last dot center */}
          <div
            aria-hidden="true"
            className="absolute bottom-[90px] left-[9px] top-[90px] w-[2px] bg-gradient-to-b from-[#FF8A3D] via-[#FDF5A6] to-[#FF8A3D]"
          />

          {countries.map((country) => (
            <div
              key={country.country}
              className="relative flex w-full items-center">
              {/* Orange Timeline Dot on the Vertical Line */}
              <div
                aria-hidden="true"
                className="absolute -left-[35px] top-1/2 z-20 h-[18px] w-[18px] -translate-y-1/2 rounded-full bg-[#FF8A3D] shadow-[0_0_12px_rgba(255,138,61,0.6)] sm:-left-[47px]"
              />

              {/* Horizontal Dotted Connector from Dot to Card */}
              <div
                aria-hidden="true"
                className="absolute -left-[18px] top-1/2 z-10 w-[18px] -translate-y-1/2 border-t-[2px] border-dotted border-[#FDF5A6]/80 sm:-left-[30px] sm:w-[30px]"
              />

              <CountryCard
                title={country.title}
                description={country.description}
                side="right"
              />
            </div>
          ))}
        </div>

        {/* Bottom Country Summary */}
        <div className="relative z-10 mt-12 flex w-full max-w-[885px] flex-col items-center gap-3 rounded-[12px] border border-white/[0.04] bg-gradient-to-r from-[#151311] via-[#1D1713] to-[#211812] px-5 pt-6 pb-2 sm:mt-10 sm:px-10">
          <p className="max-w-[800px] text-center text-[12px] font-medium leading-[150%] text-[#D2D2D2]">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            results that meet the unique needs of businesses and individuals in
            the{" "}
            <span className="font-semibold text-[#FF8A3D]">
              UK, USA, India, and Bangladesh.
            </span>
          </p>

          {/* Country Flags */}
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            {flags.map((item) => (
              <div
                key={item.name}
                aria-label={item.name}
                title={item.name}
                className="relative h-[58px] w-[100px] overflow-hidden rounded-[4px] transition-transform duration-300 hover:-translate-y-1">
                <Image
                  src={item.src}
                  alt={`${item.name} flag`}
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Countries;
