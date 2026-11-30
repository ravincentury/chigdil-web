"use client";

import Image from "next/image";
import Link from "next/link";

export default function Quote() {
  return (
    <section className="w-full bg-[#f8f1e7] px-5 pt-[40px] pb-10 sm:px-8 md:px-16 md:py-12 xl:px-16 2xl:px-24 2xl:py-16 min-[1920px]:px-32 min-[1920px]:py-20">
      <div className="flex w-full flex-col justify-between md:flex-row md:items-center md:gap-6">
        {/* Quote Text - Aligned with "More Than Just a Homestay" left edge */}
        <div className="w-[352px] max-w-full min-h-[92.2px] text-left md:w-full md:max-w-[650px] md:translate-x-8 2xl:max-w-[760px] min-[1920px]:max-w-[850px] min-[1920px]:translate-x-12">
          <p className="font-moulin-italic text-[12.5px] font-medium leading-[155%] text-[#555] sm:text-[15px] md:text-[16px] md:leading-[150%] 2xl:text-[18px] min-[1920px]:text-[20px]">
            <span className="block whitespace-nowrap md:inline md:whitespace-normal">
              “Ironically, tourists helped us Ladakhis understand our own
            </span>
            <span className="block md:inline">
              {" "}
              unique traditions.”
            </span>
          </p>

          <p className="mt-[12px] font-neptune text-[12px] text-[#555] sm:text-[13px] md:mt-1 md:text-sm 2xl:text-base min-[1920px]:text-lg">
            — Tsering Motup Siddho
          </p>
        </div>

        {/* Book Your Stay */}
        <Link
          href="/booking"
          aria-label="Book Your Stay"
          className="mt-[40px] block w-[350.49px] max-w-full shrink-0 self-start md:mt-0 md:w-auto md:max-w-none md:self-auto"
        >
          {/* Mobile image (shown below md, hidden on md+) */}
          <Image
            src="/assets/buttons/book-your-stay-mb.png"
            alt="Book Your Stay"
            width={351}
            height={49}
            className="block h-[48.12px] w-[350.49px] max-w-full object-contain md:hidden"
            priority
          />

          {/* Desktop image (hidden on mobile, shown on md+) */}
          <Image
            src="/assets/buttons/book-your-stay.png"
            alt="Book Your Stay"
            width={267}
            height={48}
            className="hidden h-[46px] w-full object-fill sm:h-[50px] md:block md:h-[48.01px] md:w-[266.48px] md:object-contain"
            priority
          />
        </Link>
      </div>
    </section>
  );
}