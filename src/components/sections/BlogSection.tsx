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
    <section className="relative mx-auto w-full max-w-[1920px] overflow-hidden bg-black py-16 text-white sm:py-20 lg:py-25">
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
          <div className="inline-flex h-[28px] items-center justify-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 text-[11px] font-semibold tracking-[0.12em] text-[#FF8A3D]">
            Our Blogs
          </div>

          {/* Heading */}
          <h2 className="font-mono text-[22px] font-medium capitalize leading-[140%] tracking-[-0.04em] sm:text-[28px]">
            Recently Posted <span className="text-[#FF8A3D]">Blog</span>
          </h2>

          {/* Description */}
          <p className="max-w-[619px] text-[12px] font-medium leading-[150%] text-[#D2D2D2] sm:text-[14px]">
            This section addresses frequently asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="mt-10 grid w-full grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-3 lg:gap-x-[31px] lg:gap-y-8">
          {blogs.map((blog) => (
            <article
              key={blog.title}
              className="flex min-w-0 w-full flex-col gap-4">
              {/* Blog Image */}
              <Link
                href={blog.href}
                className="group relative block aspect-[446/340] w-full overflow-hidden rounded-[16px]">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 446px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Category Badge */}
                <span className="absolute bottom-4 right-4 inline-flex h-[26px] items-center justify-center rounded-full bg-[#F7F2F2] px-3 text-[11px] font-medium leading-[150%] text-[#FF8A3D] sm:text-[12px]">
                  {blog.category}
                </span>
              </Link>

              {/* Blog Content */}
              <div className="flex flex-1 flex-col items-start gap-2">
                {/* Date */}
                <p className="text-[12px] font-medium leading-[150%] text-[#FF8A3D] sm:text-[14px]">
                  {blog.date}
                </p>

                {/* Title */}
                <h3 className="w-full break-words text-[17px] font-semibold leading-[150%] text-[#F7F2F2] sm:text-[18px] lg:text-[20px]">
                  {blog.title}
                </h3>

                {/* Description */}
                <p className="w-full text-[13px] font-normal leading-[150%] text-[#D2D2D2] sm:text-[14px]">
                  {blog.description}
                </p>

                {/* Read More */}
                <Link
                  href={blog.href}
                  className="group mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-[#FF8A3D] transition-colors duration-300 hover:text-[#FDF5A6]">
                  Read More
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Blogs Button */}
        <div className="mt-12 flex justify-center lg:mt-auto lg:pt-10">
          <Link
            href="/#blogs"
            className="group relative isolate inline-flex h-[56px] w-full max-w-[252px] items-center justify-center gap-2 overflow-hidden rounded-[12px] border border-[#FF8A3D]/50 bg-gradient-to-b from-[#FF8A3D] to-[#FE6511] px-5 text-[13px] font-semibold text-[#F7F2F2] shadow-[0_4px_4px_#FF8A3D29,0_24.72px_32.26px_#FF8A3D33,inset_0_1px_4px_2px_#FFEDDB,inset_0_1px_16px_2px_#FFEDDB] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_#FF8A3D55,inset_0_1px_16px_2px_#FFEDDB] sm:text-[14px]">
            <Image
              src="/images/testimonial/button-bg.png"
              alt="button-bg"
              fill
              sizes="252px"
              className="pointer-events-none -z-10 object-cover opacity-40 mix-blend-plus-lighter"
            />

            <span className="relative z-10 whitespace-nowrap">
              View Our All Blog Post
            </span>

            <ArrowUpRight
              size={18}
              className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
