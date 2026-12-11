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
    <section className="relative isolate mx-auto flex min-h-[600px] w-full max-w-[1920px] flex-col items-center justify-center overflow-hidden bg-black px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24 xl:px-12">
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{ filter: "blur(0.6px)" }}>
        <Image
          src="/images/childpanel/bg-main-content.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Background Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.36) 55%, rgba(0, 0, 0, 0.4) 100%), linear-gradient(180deg, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.58) 50%, rgba(0, 0, 0, 0.58) 100%)",
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-10 sm:gap-12 lg:gap-[52px]">
        {/* Heading */}
        <div className="flex w-full max-w-[885px] flex-col items-center gap-2.5 text-center">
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
          <span className="flex h-[28px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20]/90 px-4 font-sans text-[10px] font-medium leading-none tracking-[0.12em] text-[#FF8A3D] sm:text-[11px]">
            Why Choose Us
          </span>

          {/* Main Heading */}
          <h2 className="mt-0.5 font-sans text-[22px] font-medium leading-tight tracking-[-0.01em] text-white sm:text-[26px] md:text-[28px] lg:text-[32px]">
            Why Users Choose Us?
          </h2>
        </div>

        {/* Review Cards Container */}
        <div className="grid w-full grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8 xl:gap-10">
          {reviews.map((review) => (
            <a
              key={review.id}
              href={review.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View our ${review.name} reviews`}
              className="group relative flex h-[210px] w-full max-w-[400px] flex-col items-center justify-center overflow-hidden rounded-[16px] bg-black/25 transition-all duration-300 hover:-translate-y-2 hover:bg-black/35 hover:shadow-[0px_12px_35px_#FF8A3D20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A3D] focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:h-[230px] sm:rounded-[18px] lg:h-[245px] lg:max-w-none lg:rounded-[20px]">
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Platform Decorative Background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[inherit]">
                <Image
                  src={review.background}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className={`object-contain ${review.position} transition-transform duration-700 group-hover:scale-[1.05]`}
                />
              </div>

              {/* Gradient Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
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
              <div className="relative z-20 flex flex-col items-center justify-center gap-3 sm:gap-3.5">
                {/* Platform Logo */}
                <div className="flex h-[65px] w-full items-center justify-center sm:h-[74px]">
                  <Image
                    src={review.logo}
                    alt={review.name}
                    width={217}
                    height={75}
                    sizes="(max-width: 640px) 65vw, 200px"
                    className="h-auto w-[min(180px,65vw)] object-contain transition-transform duration-300 group-hover:scale-105 sm:w-[min(200px,65vw)]"
                  />
                </div>

                {/* Five Stars */}
                <div
                  className="flex items-center gap-[4px] text-[#FF8A3D]"
                  aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className="text-[28px] leading-none transition-transform duration-300 group-hover:scale-110 sm:text-[32px]">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
