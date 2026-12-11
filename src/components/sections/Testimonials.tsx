"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    image: "/images/testimonial/zin-min.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    image: "/images/testimonial/emily.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    image: "/images/testimonial/zin-min2.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    image: "/images/testimonial/emily.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    image: "/images/testimonial/zin-min2.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    image: "/images/testimonial/emily.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    image: "/images/testimonial/zin-min.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    image: "/images/testimonial/emily.png",
    review:
      "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
];

const Testimonials = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const updateViewport = () => {
      const desktop = mediaQuery.matches;
      setIsDesktop(desktop);
      setActiveIndex((prev) => {
        const limit = desktop
          ? testimonials.length - 2
          : testimonials.length - 1;
        return Math.min(prev, limit);
      });
    };

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  // Desktop (`sm:` and up): two focused cards; below `sm:`: single centered card
  const maxIndex = isDesktop
    ? testimonials.length - 2
    : testimonials.length - 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const progress = maxIndex > 0 ? (activeIndex / maxIndex) * 100 : 0;

  // Below `sm:`: card width is `min(340px, calc(100vw - 40px))` + `20px` gap
  // From `sm:` up: card width is `510px` + `30px` gap (pair midpoint offset is `525px`)
  const mobileCardStep = "min(340px, calc(100vw - 40px))";
  const translateXValue = isDesktop
    ? `calc(50% - 525px - ${activeIndex * 540}px)`
    : `calc(50% - (${mobileCardStep} / 2) - ${activeIndex} * (${mobileCardStep} + 20px))`;

  return (
    <section className="relative mx-auto w-full max-w-[1920px] overflow-hidden bg-black py-[50px] text-white">
      {/* Main Content Container */}
      <div className="relative mx-auto flex min-h-[732px] w-full max-w-[1920px] flex-col items-center gap-8 overflow-hidden sm:h-[732px]">
        {/* Header Content */}
        <div className="flex min-h-[210px] w-full max-w-[885px] shrink-0 flex-col items-center gap-2 px-5 text-center sm:h-[210px]">
          {/* Decorative Stars */}
          <div className="flex items-center justify-center gap-[2px]">
            {[10, 20, 30, 20, 10].map((size, index) => (
              <span
                key={index}
                className="flex items-center justify-center text-white"
                style={{ fontSize: `${size}px` }}>
                ✦
              </span>
            ))}
          </div>

          {/* Badge */}
          <div className="inline-flex h-[28px] min-w-[100px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 text-[11px] font-semibold tracking-[0.12em] text-[#FF8A3D]">
            Testimonial
          </div>

          {/* Heading */}
          <h2 className="font-mono text-[22px] font-medium leading-[140%] tracking-[-0.04em] sm:text-[28px]">
            Client feedback on our
            <br />
            <span className="text-[#FF8A3D]">Cheap SMM Panel Services</span>
          </h2>

          {/* Description */}
          <p className="max-w-[885px] text-[12px] font-medium leading-[150%] text-[#D2D2D2]">
            Nothing speaks louder than the voices of satisfied customers. At
            inforisen, we pride ourselves on
            <br className="hidden sm:block" /> the positive impacts we&apos;ve
            made on our clients.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="w-full overflow-hidden">
          <div
            className="flex items-start gap-[20px] transition-transform duration-500 ease-in-out sm:gap-[30px]"
            style={{
              transform: `translateX(${translateXValue})`,
            }}>
            {testimonials.map((testimonial, index) => {
              const isActive = isDesktop
                ? index === activeIndex || index === activeIndex + 1
                : index === activeIndex;

              return (
                <div
                  key={`${testimonial.name}-${index}`}
                  className={`w-[min(340px,calc(100vw-40px))] shrink-0 transition-all duration-500 sm:w-[510px] ${
                    isActive ? "opacity-100" : "opacity-35"
                  }`}>
                  {/* Review Card */}
                  <div
                    className={`relative flex min-h-[260px] w-full flex-col rounded-[16px] border bg-gradient-to-b from-[#171717] to-black p-5 transition-all duration-300 sm:h-[280px] sm:p-6 ${
                      isActive ? "border-[#A87935]" : "border-[#684522]/70"
                    }`}>
                    {/* Card Pointer */}
                    <div
                      className={`absolute -bottom-[11px] left-6 h-0 w-0 border-l-[12px] border-r-[12px] border-t-[12px] border-l-transparent border-r-transparent ${
                        isActive ? "border-t-[#353535]" : "border-t-[#252525]"
                      }`}
                    />

                    {/* Star Rating */}
                    <div className="flex w-fit items-center gap-[3px] rounded-[7px] bg-[#292929] px-[8px] py-[4px]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={12}
                          fill="#FFFFFF"
                          strokeWidth={0}
                          className="text-white"
                        />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="mt-4 max-w-[450px] text-[12px] font-medium leading-[1.6] text-[#D2D2D2] sm:mt-5 sm:text-[13px]">
                      {testimonial.review}
                    </p>
                  </div>

                  {/* People Container */}
                  <div className="mt-5 flex h-[70px] w-full items-center gap-[14px] pl-2">
                    <div className="relative h-[70px] w-[70px] shrink-0 overflow-hidden rounded-full border-2 border-[#FF8A3D] bg-[#252525]">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        sizes="70px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="text-[14px] font-semibold text-[#FF8A3D]">
                        {testimonial.name}
                      </h3>
                      <p className="text-[12px] font-medium text-[#D2D2D2]">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Progress Bar */}
        <div className="mt-1 flex w-full max-w-[1400px] items-center gap-0 px-5">
          <div className="relative h-[6px] w-full rounded-full bg-[#292929]">
            {/* Active Progress */}
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-[#65D99A] via-[#FFB65E] to-[#FF8A3D] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />

            {/* Progress Markers */}
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={
                  isDesktop
                    ? `Show testimonials ${index + 1} and ${index + 2}`
                    : `Show testimonial ${index + 1}`
                }
                className="absolute top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center"
                style={{
                  left: `${(index / maxIndex) * 100}%`,
                }}>
                <span
                  className={`h-[12px] w-[1px] transition-all duration-300 ${
                    activeIndex === index ? "bg-[#FF8A3D]" : "bg-white/60"
                  }`}
                />

                {activeIndex === index && (
                  <span className="absolute h-[14px] w-[14px] rounded-full border-2 border-[#FF8A3D] bg-black shadow-[0_0_8px_rgba(255,138,61,0.3)]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-0 right-5 flex items-center gap-3 opacity-0 transition-opacity hover:opacity-100">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#FF8A3D] hover:text-[#FF8A3D]">
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#FF8A3D] hover:text-[#FF8A3D]">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
