"use client";

import Image from "next/image";

const reviews = [
  {
    id: "google",
    name: "Google",
    logo: "/images/childpanel/google.png",
    background: "/images/childpanel/google-groups.png",
    position: "object-left-bottom",
    href: "#",
  },
  {
    id: "trustpilot",
    name: "Trustpilot",
    logo: "/images/childpanel/trustpilot.png",
    background: "/images/childpanel/trustpilot-groups.png",
    position: "object-bottom",
    href: "#",
  },
  {
    id: "facebook",
    name: "Facebook",
    logo: "/images/childpanel/facebook.png",
    background: "/images/childpanel/facebook-groups.png",
    position: "object-right-bottom",
    href: "#",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative isolate mx-auto flex min-h-[600px] w-full max-w-[1920px] flex-col items-center justify-center gap-10 overflow-hidden bg-black px-5 py-16 sm:gap-12 sm:px-8 sm:py-20 lg:gap-[52px] lg:px-12 xl:px-20 2xl:px-[259px]">
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          filter: "blur(0.6px)",
        }}>
        <Image
          src="/images/childpanel/bg-main-content.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Main Background Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.36) 55%, rgba(0, 0, 0, 0.4) 100%), linear-gradient(180deg, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.58) 50%, rgba(0, 0, 0, 0.58) 100%)",
        }}
      />

      {/* Heading */}
      <div className="relative z-10 flex w-full max-w-[885px] flex-col items-center gap-2.5 text-center">
        {/* Decorative Stars */}
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 text-[#F5E8D8]">
          {[10, 20, 30, 20, 10].map((size, index) => (
            <span
              key={index}
              style={{ fontSize: `${size}px` }}
              className="leading-none">
              ✦
            </span>
          ))}
        </div>

        {/* Badge */}
        <span className="flex h-[28px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20]/90 px-4 font-sans text-[11px] font-medium leading-none tracking-[0.12em] text-[#FF8A3D]">
          Why Choose Us
        </span>

        {/* Main Heading */}
        <h2 className="mt-0.5 font-sans text-[22px] font-medium leading-tight tracking-[-0.01em] text-white sm:text-[26px] md:text-[28px]">
          Why Users Choose Us?
        </h2>
      </div>

      {/* Review Cards */}
      <div className="relative z-10 grid w-full max-w-[1401px] grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-[30px]">
        {reviews.map((review) => (
          <a
            key={review.id}
            href={review.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View our ${review.name} reviews`}
            className="group relative flex h-[220px] w-full max-w-[447px] flex-col items-center justify-center gap-4 overflow-hidden rounded-[20px] bg-black/25 backdrop-blur-[2px] transition-all duration-300 hover:-translate-y-1 hover:bg-black/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:h-[245px]">
            {/* Card Background Image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                opacity: 0.05,
                mixBlendMode: "overlay",
              }}>
              <Image
                src="/images/childpanel/button-bg.png"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 447px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Platform Decorative Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[20px]">
              <Image
                src={review.background}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 447px"
                className={`object-contain ${review.position} transition-transform duration-500 group-hover:scale-[1.03]`}
              />
            </div>

            {/* 1px Gradient Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-[20px]"
              style={{
                padding: "1px",
                background:
                  "linear-gradient(107.34deg, #FDF5A6 0%, rgba(255, 138, 61, 0) 49.39%, #FF8A3D 98.43%)",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            {/* Card Content */}
            <div className="relative z-20 flex flex-col items-center justify-center gap-3.5">
              {/* Platform Logo */}
              <div className="flex h-[74px] w-full items-center justify-center">
                <Image
                  src={review.logo}
                  alt={review.name}
                  width={217}
                  height={75}
                  sizes="(max-width: 640px) 65vw, 217px"
                  className="h-auto w-[min(217px,65vw)] object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Five Stars */}
              <div
                className="flex items-center gap-[4px] text-[#FF8A3D]"
                aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <span
                    key={index}
                    className="text-[34px] leading-none transition-transform duration-200 group-hover:scale-110 sm:text-[32px]">
                    ★
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
