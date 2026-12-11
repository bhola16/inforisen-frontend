"use client";

import { ArrowUpRight, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const faqs = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Yes, your account details remain private. We never ask for your social media password. To place an order, you only need to provide the required public link or username.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Delivery time depends on the service you choose. Most orders start automatically after successful payment and processing.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Some services include refill protection. You can check the refill availability and duration on the individual service details before placing an order.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Refund eligibility depends on the order status and service conditions. Please contact our support team if you experience an issue with your order.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip feed allows you to deliver an order gradually in smaller quantities over a selected period instead of delivering the full amount at once.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "The minimum order quantity varies depending on the service. You can find the minimum and maximum order quantities on each service page.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative isolate mx-auto min-h-[889px] w-full max-w-[1920px] overflow-hidden bg-black text-white">
      {/* Background Image */}
      <div className="absolute inset-0 -z-25 overflow-hidden">
        <Image
          src="/images/testimonial/faq-img.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85 mix-blend-plus-lighter"
          style={{
            transform: "translateX(-12%) scale(1.35) scaleX(-1)",
            transformOrigin: "center",
          }}
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#000000D9]" />
      {/* Main Content */}
      <div className="mx-auto flex min-h-[889px] w-full max-w-[1400px] items-center px-5 py-20 sm:px-8 lg:px-0">
        <div className="grid w-full grid-cols-1 justify-items-center gap-12 lg:grid-cols-[520px_685px] lg:items-start lg:justify-items-stretch lg:justify-between lg:gap-0">
          {/* Left Content */}
          <div className="flex w-full flex-col items-center gap-8 text-center lg:items-start lg:text-left">
            <div className="flex w-full flex-col items-center gap-2 lg:items-start">
              {/* Decorative Stars */}
              <div className="flex items-center justify-center gap-[2px] text-white lg:justify-start">
                {[10, 20, 30, 20, 10].map((size, index) => (
                  <span
                    key={index}
                    className="leading-none"
                    style={{ fontSize: `${size}px` }}>
                    ✦
                  </span>
                ))}
              </div>

              {/* Badge */}
              <div className="inline-flex h-[28px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 text-[11px] font-semibold tracking-[0.12em] text-[#FF8A3D]">
                Frequently Asked Question
              </div>

              {/* Heading */}
              <h2 className="max-w-[420px] font-mono text-[24px] font-medium capitalize leading-[140%] tracking-[-0.04em] sm:text-[28px]">
                <span className="text-[#FF8A3D]">Most asked questions</span>
                <br />
                On Our SMM Panel
              </h2>

              {/* Description */}
              <p className="max-w-[400px] text-[14px] font-medium leading-[150%] text-[#D2D2D2]">
                See our replies to some of the most asked questions about SMM
                panels.
              </p>
            </div>

            {/* Contact Button */}
            <Link
              href="#contact"
              className="group relative isolate inline-flex h-[56px] w-[166px] items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FF8A3D]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-7 text-[16px] font-semibold text-[#F7F2F2] shadow-[0_4px_4px_#FF8A3D29,0_24.72px_32.26px_#FF8A3D33,inset_0_1px_4px_2px_#FFEDDB,inset_0_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_#FF8A3D55,inset_0_1px_16px_2px_#FFEDDB]">
              <Image
                src="/images/testimonial/button-bg.png"
                alt=""
                fill
                priority
                sizes="166px"
                className="pointer-events-none -z-10 object-cover opacity-40 mix-blend-plus-lighter"
              />

              <span className="relative z-10">Contact Us</span>

              <ArrowUpRight
                size={18}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Right FAQ Accordion */}
          <div className="mx-auto flex w-full max-w-[685px] flex-col lg:mx-0">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`w-full overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "my-1 rounded-[16px] border-b-[0.5px] border-[#8C8C8C] bg-[linear-gradient(94.78deg,#FF8A3D_-10.05%,#C63508_118.93%)]"
                      : "border-b border-[#8F542E]/70"
                  }`}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className={`flex w-full cursor-pointer items-center justify-between gap-5 px-5 py-6 text-left transition-colors duration-300 sm:px-8 ${
                      isOpen ? "pb-0" : "min-h-[78px] hover:text-[#FF8A3D]"
                    }`}>
                    <span className="text-[14px] font-semibold leading-[150%] text-white sm:text-[15px]">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#F7F2F2] text-[#FF8A3D]"
                          : "bg-[#FF8A3D] text-white"
                      }`}>
                      {isOpen ? (
                        <Minus size={14} strokeWidth={2.5} />
                      ) : (
                        <Plus size={14} strokeWidth={2.5} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 pt-3 sm:px-8">
                      <p className="text-[13px] font-medium leading-[1.6] text-white">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
