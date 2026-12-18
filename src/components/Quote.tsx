"use client";

import Image from "next/image";
import Link from "next/link";

export default function Quote() {
  return (
    <section className="w-full bg-[#f8f1e7] px-6 pt-[32px] pb-[48px] sm:px-8 md:px-16 md:py-12 xl:px-24 2xl:px-28 2xl:py-16 min-[1920px]:px-[136px] min-[1920px]:py-20">
      <div className="mx-auto grid w-full max-w-[377px] grid-cols-4 items-center gap-y-[40px] sm:max-w-none md:grid-cols-12 md:gap-x-8 md:gap-y-0">
        {/* Quote Text */}
        <div className="col-span-4 text-left md:col-span-8 md:max-w-[650px] 2xl:max-w-[760px] min-[1920px]:max-w-[850px]">
          <p className="font-moulin-italic text-[14px] font-medium leading-[155%] tracking-[-0.02em] text-[#555] sm:text-[15px] sm:tracking-normal md:text-[16px] md:leading-[150%] 2xl:text-[18px] min-[1920px]:text-[20px]">
            “Ironically, tourists helped us Ladakhis understand our own unique
            traditions.”
          </p>

          <p className="mt-[8px] text-left font-neptune text-[12px] leading-[140%] text-[#555] sm:text-[13px] md:mt-1.5 md:text-sm 2xl:text-base min-[1920px]:text-lg">
            — Tsering Motup Siddho
          </p>
        </div>

        {/* Book Your Stay */}
        <div className="col-span-4 md:col-span-4 md:justify-self-end">
          <Link
            href="/booking"
            aria-label="Book Your Stay"
            className="block w-full md:w-auto"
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
      </div>
    </section>
  );
}
