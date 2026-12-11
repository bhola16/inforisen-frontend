"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const blogs = [
  {
    category: "Smm Panel",
    image: "/images/testimonial/smm-panel.png",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    description:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    href: "#",
  },
  {
    category: "Marketing",
    image: "/images/testimonial/marketing.png",
    date: "Sunday, 08 Mar 2026",
    title:
      "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    description:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...",
    href: "#",
  },
  {
    category: "Smm Panel",
    image: "/images/testimonial/smm-panel2.png",
    date: "Sunday, 08 Mar 2026",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    description:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    href: "#",
  },
];

export default function BlogSection() {
  return (
    <section className="relative mx-auto w-full max-w-[1920px] overflow-hidden bg-black py-12 text-white sm:py-16 lg:py-25">
      <div className="mx-auto flex min-h-0 w-full max-w-[1400px] flex-col px-4 sm:px-6 md:px-8 lg:min-h-[928px] lg:px-0">
        {/* Header */}
        <div className="mx-auto flex w-full max-w-[619px] flex-col items-center gap-2 text-center">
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
          <div className="inline-flex h-[26px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 text-[10px] font-semibold tracking-[0.12em] text-[#FF8A3D] sm:h-[28px] sm:text-[11px]">
            Our Blogs
          </div>

          {/* Heading */}
          <h2 className="font-mono text-[20px] font-medium capitalize leading-[140%] tracking-[-0.04em] sm:text-[24px] lg:text-[28px]">
            Recently Posted <span className="text-[#FF8A3D]">Blog</span>
          </h2>

          {/* Description */}
          <p className="max-w-[619px] text-[11px] font-medium leading-[150%] text-[#D2D2D2] sm:text-[13px] lg:text-[14px]">
            This section addresses frequently asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="mt-8 grid w-full grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:mt-10 sm:grid-cols-2 sm:gap-y-9 lg:mt-[60px] lg:grid-cols-3 lg:justify-items-stretch lg:gap-x-[31px] lg:gap-y-8">
          {blogs.map((blog) => (
            <article
              key={blog.title}
              className="flex w-full max-w-[360px] min-w-0 flex-col gap-3 sm:max-w-[330px] sm:gap-3.5 lg:max-w-none lg:gap-4">
              {/* Blog Image */}
              <Link
                href={blog.href}
                className="group relative block aspect-[446/300] w-full overflow-hidden rounded-[12px] sm:rounded-[14px] lg:aspect-[446/340] lg:rounded-[16px]">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 446px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Category Badge */}
                <span className="absolute bottom-3 right-3 inline-flex h-[23px] items-center justify-center rounded-full bg-[#F7F2F2] px-3 text-[10px] font-medium leading-[150%] text-[#FF8A3D] sm:bottom-3 sm:right-3 sm:h-[24px] sm:text-[11px] lg:bottom-4 lg:right-4 lg:h-[26px] lg:text-[12px]">
                  {blog.category}
                </span>
              </Link>

              {/* Blog Content */}
              <div className="flex flex-1 flex-col items-start gap-1.5 sm:gap-2">
                {/* Date */}
                <p className="text-[10px] font-medium leading-[150%] text-[#FF8A3D] sm:text-[12px] lg:text-[14px]">
                  {blog.date}
                </p>

                {/* Title */}
                <h3 className="w-full break-words text-[14px] font-semibold leading-[145%] text-[#F7F2F2] sm:text-[16px] lg:text-[20px]">
                  {blog.title}
                </h3>

                {/* Description */}
                <p className="w-full text-[11px] font-normal leading-[150%] text-[#D2D2D2] sm:text-[12px] lg:text-[14px]">
                  {blog.description}
                </p>

                {/* Read More */}
                <Link
                  href={blog.href}
                  className="group mt-1 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#FF8A3D] transition-colors duration-300 hover:text-[#FDF5A6] sm:text-[13px] lg:mt-2 lg:gap-2 lg:text-[14px]">
                  Read More
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-4 sm:w-4 lg:h-[17px] lg:w-[17px]"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Blogs Button */}
        <div className="mt-10 flex justify-center lg:mt-auto lg:pt-10">
          <Link
            href="/#blogs"
            className="group relative isolate inline-flex h-[48px] w-full max-w-[220px] items-center justify-center gap-2 overflow-hidden rounded-[10px] border border-[#FF8A3D]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-4 text-[12px] font-semibold text-[#F7F2F2] shadow-[0_4px_4px_#FF8A3D29,0_24.72px_32.26px_#FF8A3D33,inset_0_1px_4px_2px_#FFEDDB,inset_0_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_#FF8A3D55,inset_0_1px_16px_2px_#FFEDDB] sm:h-[52px] sm:max-w-[235px] sm:text-[13px] lg:h-[56px] lg:max-w-[252px] lg:rounded-[12px] lg:px-5 lg:text-[14px]">
            <Image
              src="/images/testimonial/button-bg.png"
              alt=""
              fill
              sizes="252px"
              className="pointer-events-none -z-10 object-cover opacity-40 mix-blend-plus-lighter"
            />

            <span className="relative z-10 whitespace-nowrap">
              View Our All Blog Post
            </span>

            <ArrowUpRight
              size={16}
              className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 lg:h-[18px] lg:w-[18px]"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
