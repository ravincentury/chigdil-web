"use client";

import Image from "next/image";
import Link from "next/link";

export default function Quote() {
  return (
    <section className="w-full bg-[#f8f1e7] px-6 pt-[32px] pb-[48px] sm:px-8 md:px-16 md:py-12 xl:px-16 2xl:px-24 2xl:py-16 min-[1920px]:px-32 min-[1920px]:py-20">
      <div className="mx-auto flex w-full max-w-[377px] flex-col justify-between sm:max-w-none md:flex-row md:items-center md:gap-6">
        {/* Quote Text */}
        <div className="w-full text-left md:w-auto md:flex-1 md:max-w-[650px] md:translate-x-8 2xl:max-w-[760px] min-[1920px]:max-w-[850px] min-[1920px]:translate-x-12">
          <p className="font-moulin-italic text-[12.5px] font-medium leading-[155%] tracking-[-0.01em] text-[#555] min-[375px]:text-[13px] sm:text-[15px] sm:tracking-normal md:text-[16px] md:leading-[150%] 2xl:text-[18px] min-[1920px]:text-[20px]">
            <span className="block whitespace-nowrap md:inline md:whitespace-normal">
              “Ironically, tourists helped us Ladakhis understand our own
            </span>
            <span className="block whitespace-nowrap md:inline md:whitespace-normal">
              {" "}
              unique traditions.”
            </span>
          </p>

          <p className="mt-[8px] text-right font-neptune text-[12px] leading-[140%] text-[#555] sm:text-[13px] md:mt-1.5 md:text-left md:text-sm 2xl:text-base min-[1920px]:text-lg">
            — Tsering Motup Siddho
          </p>
        </div>

        {/* Book Your Stay */}
        <Link
          href="/booking"
          aria-label="Book Your Stay"
          className="mt-[40px] block w-full shrink-0 self-start md:mt-0 md:w-auto md:max-w-none md:self-auto"
        >
          {/* Mobile image */}
          <Image
            src="/assets/buttons/book-your-stay-mb.svg"
            alt="Book Your Stay"
            width={377}
            height={66}
            className="block h-[66px] w-full object-fill sm:h-[70px] md:hidden"
            priority
          />

          {/* Desktop image */}
          <Image
            src="/assets/buttons/book-your-stay.svg"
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
