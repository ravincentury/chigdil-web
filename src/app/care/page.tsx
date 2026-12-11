"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import CardSlider from "@/components/Cardslider";

const careLines = [
  "Enjoy Ladakhi mak- mak (similar to momo) and paba, a multi-grain doughy",
  "bread served with thangthur, yogurt made from caper shoots. Savor hand-",
  "rolled barley noodle soups with peas and potatoes, buckwheat pancakes,",
  "and praku, pasta in a creamy walnut sauce with chuffa, a dry yak-milk  ",
  "cottage cheese.",
];

const careMobileLines = [
  "Enjoy Ladakhi mak- mak (similar to momo)",
  "and paba, a multi-grain doughy bread served",
  "with thangthur, yogurt made from caper",
  "shoots. Savor hand-rolled barley noodle",
  "soups with peas and potatoes, buckwheat",
  "pancakes, and praku, pasta in a creamy",
  "walnut sauce with chuffa, a dry yak-milk",
  "cottage cheese.",
];

const slides = [
  {
    image: "/assets/care/care.jpg",
    mobileImage: "/assets/care/care-mb.jpg",
    title: "Agriculture",
  },
  {
    image: "/assets/care/care2.png",
    mobileImage: "/assets/care/care2-mobile.png",
    title: "",
  },
  {
    image: "/assets/care/care3.png",
    mobileImage: "/assets/care/care3-mobile.png",
    title: "",
  },
  {
    image: "/assets/care/care4.png",
    mobileImage: "/assets/care/care4-mobile.png",
    title: "",
  },
];

const nightViewMobileSlides = [
  { image: "/assets/care/archery-mb.jpg", alt: "Care archery slide 1" },
  { image: "/assets/care/heritage-mobile-2.png", alt: "Care archery slide 2" },
  { image: "/assets/care/heritage-mobile-3.png", alt: "Care archery slide 3" },
  { image: "/assets/care/heritage-mobile-4.png", alt: "Care archery slide 4" },
];

const careCards = [
  { id: 1, name: "Bokcha", image: "/assets/cards/amchi/bokcha.png" },
  { id: 2, name: "Leather Pouches", image: "/assets/cards/amchi/leather-pouches.png" },
  { id: 3, name: "Paru", image: "/assets/cards/amchi/paru.png" },
  { id: 4, name: "Sagu", image: "/assets/cards/amchi/sagu.png" },
  { id: 5, name: "Sagu-With-Khap-case", image: "/assets/cards/amchi/sagu-with-khap-case.png" },
  { id: 6, name: "Mantur", image: "/assets/cards/amchi/mantur.png" },
  { id: 7, name: "Maitil", image: "/assets/cards/amchi/maitil.png" },
  { id: 8, name: "Merdan", image: "/assets/cards/amchi/merdan.png" },
  { id: 9, name: "Mambu", image: "/assets/cards/amchi/mambu.png" },
];

function getResponsivePaddingLeft(width: number): number {
  if (width >= 1920) return 176;
  if (width >= 1536) return 128;
  if (width >= 1440) return 96;
  if (width >= 1280) return 96;
  if (width >= 1024) return 96;
  if (width >= 768) return 96;

  const cardWidth = Math.min(377, width - 48);
  return Math.max(24, Math.round((width - cardWidth) / 2));
}

export default function CarePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [activeNightSlide, setActiveNightSlide] = useState(0);
  const [paddingLeftPx, setPaddingLeftPx] = useState<number>(96);
  const mobileSliderRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[activeSlide];
  const currentNightSlide = nightViewMobileSlides[activeNightSlide];

  useEffect(() => {
    const handleResize = () => {
      setPaddingLeftPx(getResponsivePaddingLeft(window.innerWidth));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const previousSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const scrollToMobileCard = (index: number) => {
    const container = mobileSliderRef.current;
    if (!container) return;
    const clampedIndex = Math.max(0, Math.min(index, careCards.length - 1));
    const item = container.children[clampedIndex] as HTMLElement | undefined;
    if (!item) return;

    const itemCenter =
      item.getBoundingClientRect().left -
      container.getBoundingClientRect().left +
      container.scrollLeft +
      item.offsetWidth / 2;

    const targetLeft = itemCenter - container.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
    setActiveCardIndex(clampedIndex);
  };

  const handleMobileCardPrev = () => {
    scrollToMobileCard(activeCardIndex - 1);
  };

  const handleMobileCardNext = () => {
    scrollToMobileCard(activeCardIndex + 1);
  };

  const previousNightSlide = () => {
    setActiveNightSlide((prev) =>
      prev === 0 ? nightViewMobileSlides.length - 1 : prev - 1
    );
  };

  const nextNightSlide = () => {
    setActiveNightSlide((prev) =>
      prev === nightViewMobileSlides.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <main className="w-full bg-[#F8F1E7] text-[#555555]">
      {/* DESKTOP HERO SECTION */}
      <section className="relative hidden h-screen min-h-[650px] w-full overflow-hidden md:block 2xl:min-h-[850px] min-[1920px]:min-h-[1000px]">
        <img
          src={currentSlide.image}
          alt={currentSlide.title || "Care slide"}
          className="h-full w-full object-cover object-center"
        />

        {/* Gradient overlay behind white text for readability */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-black/25 via-black/25"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-[url('/assets/texture/texture.png')] bg-left bg-no-repeat opacity-[0.05]"
          aria-hidden="true"
        />

        <div className="absolute inset-0 mt-35 flex items-center px-16 2xl:px-24 min-[1920px]:px-32">
          <div className="relative w-full text-left text-[#f8f1e7]">
            <div className="relative flex w-full items-center">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
                className="absolute left-[-44px] top-1/2 z-10 -translate-y-1/2 2xl:left-[-52px] min-[1920px]:left-[-60px]"
              >
                <Image
                  src="/assets/buttons/left.svg"
                  alt="Previous"
                  width={48}
                  height={48}
                  unoptimized
                  className="h-8 w-8 2xl:h-9 2xl:w-9 min-[1920px]:h-10 min-[1920px]:w-10"
                />
              </button>

              <div className="relative flex w-full items-center justify-between">
                <h1 className="translate-x-8 font-moulin text-[32px] font-medium leading-tight 2xl:text-[36px] min-[1920px]:translate-x-12 min-[1920px]:text-[40px]">
                  {currentSlide.title}
                </h1>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-[-44px] top-1/2 z-10 -translate-y-1/2 2xl:right-[-52px] min-[1920px]:right-[-60px]"
                >
                  <Image
                    src="/assets/buttons/right.svg"
                    alt="Next"
                    width={48}
                    height={48}
                    unoptimized
                    className="h-8 w-8 2xl:h-9 2xl:w-9 min-[1920px]:h-10 min-[1920px]:w-10"
                  />
                </button>
              </div>
            </div>

            <div className="mt-2 max-w-[650px] translate-x-8 2xl:max-w-[760px] min-[1920px]:max-w-[820px] min-[1920px]:translate-x-12">
              <p className="font-neptune text-sm leading-[150%] 2xl:text-base min-[1920px]:text-[17px]">
                {careLines.map((line, index) => (
                  <span key={index} className="block">
                    {line}
                  </span>
                ))}
              </p>

              <div className="mt-10 flex items-center gap-2.5 2xl:mt-12 min-[1920px]:mt-14">
                {slides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 w-1.5 rotate-45 ${
                      activeSlide === index ? "bg-[#f8f1e7]" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE HERO SECTION */}
      <section className="w-full bg-[#F8F1E7] md:hidden">
        <div className="relative w-full overflow-hidden">
          <img
            key={currentSlide.mobileImage || currentSlide.image}
            src={currentSlide.mobileImage || currentSlide.image}
            alt={currentSlide.title || "Care slide"}
            className="h-auto w-full object-cover object-center"
          />
        </div>

        <div className="w-full px-6 pb-8 pt-6 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 w-2 rotate-45 ${
                    activeSlide === index ? "bg-[#AA391C]" : "bg-[#AA391C]/50"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={previousSlide}
                aria-label="Previous slide"
                className="flex h-8 w-8 items-center justify-center"
              >
                <Image
                  src="/assets/buttons/left-arrow.svg"
                  alt="Previous Arrow"
                  width={48}
                  height={48}
                  unoptimized
                  className="h-6 w-6 object-contain"
                />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-8 w-8 items-center justify-center"
              >
                <Image
                  src="/assets/buttons/right-arrow.svg"
                  alt="Next Arrow"
                  width={48}
                  height={48}
                  unoptimized
                  className="h-6 w-6 object-contain"
                />
              </button>
            </div>
          </div>

          <h1 className="mt-10 font-moulin text-[28px] font-medium leading-[120%] text-[#555555]">
            {currentSlide.title}
          </h1>

          <p className="mt-3 font-neptune text-[15px] leading-[1.6] text-[#555555]">
            {careMobileLines.map((line, index) => (
              <span key={index} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* AMCHI + CARDS WRAPPER (Mobile: Cards first, Desktop: Text first) */}
      <div className="flex w-full flex-col bg-[#f8f1e7]">
        {/* AMCHI TEXT SECTION */}
        <section className="order-2 w-full px-6 pt-5 pb-12 md:order-1 md:px-16 md:pt-24 md:pb-12 2xl:px-24 2xl:pt-28 2xl:pb-14 min-[1920px]:px-32 min-[1920px]:pt-32 min-[1920px]:pb-16">
          <div className="grid w-full grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-12 2xl:gap-16 min-[1920px]:gap-20">
            <h2 className="font-moulin text-[28px] font-medium leading-[120%] text-[#555555] md:translate-x-8 md:text-[32px] md:leading-[150%] 2xl:text-[36px] min-[1920px]:translate-x-12 min-[1920px]:text-[40px]">
              <span className="block md:inline">Amchi</span>
            </h2>

            <p className="font-neptune text-[16px] leading-[150%] tracking-wide text-[#555555] 2xl:text-[17px] min-[1920px]:text-lg">
              ChigDil is a cooperative sanctuary with just nine elegant homestays set amidst the grandeur, beauty and spirituality of the Trans-Himalayas. In a society characterized by growing polarization, the community rotation system offers visitors a way to experience how to engage with opposites and the nuances between them to drive constructive change.
            </p>
          </div>
        </section>

        {/* CARE CARDS SECTION */}
        <section className="order-1 w-full overflow-x-clip pt-8 pb-2 md:order-2 md:pt-0 md:pb-16">
          <CardSlider
            paddingLeftPx={paddingLeftPx}
            externalScrollRef={mobileSliderRef}
            activeIndex={activeCardIndex}
            onActiveIndexChange={setActiveCardIndex}
            arrowClassName="md:translate-x-[6px]"
            itemClassName="w-[min(377px,calc(100vw-48px))] shrink-0 md:w-[calc((50vw-136px)/2)] 2xl:w-[calc((50vw-160px)/2)] min-[1920px]:w-[calc((50vw-200px)/2)]"
          >
            {careCards.map((card) => (
              <div
                key={card.id}
                className="relative aspect-[268/426] w-full overflow-hidden"
              >
                <img
                  src={card.image}
                  alt={card.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </CardSlider>

          {/* Mobile Diamond Indicators + Arrows aligned with card width */}
          <div className="mt-5 md:hidden">
            <div className="mx-auto flex w-[min(377px,calc(100vw-48px))] items-center justify-between">
              <div className="flex items-center gap-1">
                {careCards.map((card, index) => (
                  <button
                    key={card.id}
                    type="button"
                    aria-label={`Go to card ${index + 1}`}
                    aria-current={activeCardIndex === index ? "step" : undefined}
                    onClick={() => scrollToMobileCard(index)}
                    className="flex h-3 w-3 items-center justify-center"
                  >
                    <span
                      className={`h-1.5 w-1.5 rotate-45 border border-[#aa391c] transition-all duration-300 ${
                        activeCardIndex === index
                          ? "bg-[#aa391c] opacity-100"
                          : "bg-transparent opacity-50"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex translate-x-[4px] items-center gap-3">
                <button
                  type="button"
                  onClick={handleMobileCardPrev}
                  disabled={activeCardIndex === 0}
                  aria-label="Previous card"
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <Image
                    src="/assets/buttons/left-arrow.svg"
                    alt="Previous Arrow"
                    width={48}
                    height={48}
                    unoptimized
                    className="h-6 w-6 object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={handleMobileCardNext}
                  disabled={activeCardIndex === careCards.length - 1}
                  aria-label="Next card"
                  className="flex h-8 w-8 items-center justify-center"
                >
                  <Image
                    src="/assets/buttons/right-arrow.svg"
                    alt="Next Arrow"
                    width={48}
                    height={48}
                    unoptimized
                    className="h-6 w-6 object-contain"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* MOBILE ARCHERY IMAGE + CONTROLS */}
      <section className="w-full bg-[#f8f1e7] pt-6 md:hidden">
        <div className="relative w-full overflow-hidden">
          <img
            src={currentNightSlide.image}
            alt={currentNightSlide.alt}
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-5 flex w-full items-center justify-between px-6">
          <div className="flex items-center gap-1">
            {nightViewMobileSlides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`Go to archery slide ${index + 1}`}
                aria-current={activeNightSlide === index ? "step" : undefined}
                onClick={() => setActiveNightSlide(index)}
                className="flex h-3 w-3 items-center justify-center"
              >
                <span
                  className={`h-1.5 w-1.5 rotate-45 border border-[#aa391c] transition-all duration-300 ${
                    activeNightSlide === index
                      ? "bg-[#aa391c] opacity-100"
                      : "bg-transparent opacity-50"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={previousNightSlide}
              aria-label="Previous archery slide"
              className="flex h-8 w-8 items-center justify-center"
            >
              <Image
                src="/assets/buttons/left-arrow.svg"
                alt="Previous Arrow"
                width={48}
                height={48}
                unoptimized
                className="h-6 w-6 object-contain"
              />
            </button>

            <button
              type="button"
              onClick={nextNightSlide}
              aria-label="Next archery slide"
              className="flex h-8 w-8 items-center justify-center"
            >
              <Image
                src="/assets/buttons/right-arrow.svg"
                alt="Next Arrow"
                width={48}
                height={48}
                unoptimized
                className="h-6 w-6 object-contain"
              />
            </button>
          </div>
        </div>
      </section>

      {/* ARCHERY SECTION */}
      <section className="w-full bg-[#f8f1e7] px-6 pt-[40px] pb-12 md:px-16 md:py-10 2xl:px-24 2xl:py-16 min-[1920px]:px-32 min-[1920px]:py-20">
        <div className="grid w-full grid-cols-1 items-start gap-[12px] md:grid-cols-2 md:gap-12 2xl:gap-16 min-[1920px]:gap-20">
          <h2 className="font-moulin text-[32px] font-medium leading-[1.15] tracking-tight text-[#555555] md:translate-x-8 2xl:text-[36px] min-[1920px]:translate-x-12 min-[1920px]:text-[40px]">
            <span className="block md:inline">Archery</span>
          </h2>

          <p className="font-neptune text-[16px] leading-[150%] tracking-wide text-[#555555] 2xl:text-[17px] min-[1920px]:text-lg">
            ChigDil is a cooperative sanctuary with just nine elegant homestays set amidst the grandeur, beauty and spirituality of the Trans-Himalayas. In a society characterized by growing polarization, the community rotation system offers visitors a way to experience how to engage with opposites and the nuances between them to drive.
          </p>
        </div>

        <div className="mt-20 h-[1.5px] w-full bg-[#AA391C] md:hidden" />
      </section>

      {/* FULL WIDTH ARCHERY IMAGE */}
      <section className="relative hidden w-full overflow-hidden md:block">
        <img
          src="/assets/care/archery.jpg"
          alt="Archery image"
          className="h-full w-full object-cover object-center"
        />

        <button
          type="button"
          aria-label="Previous"
          className="absolute left-8 top-1/2 z-10 -translate-y-1/2 2xl:left-12"
        >
          <Image
            src="/assets/buttons/left.svg"
            alt="Previous"
            width={48}
            height={48}
            unoptimized
            className="h-8 w-8 2xl:h-9 2xl:w-9 min-[1920px]:h-10 min-[1920px]:w-10"
          />
        </button>

        <button
          type="button"
          aria-label="Next"
          className="absolute right-8 top-1/2 z-10 -translate-y-1/2 2xl:right-12"
        >
          <Image
            src="/assets/buttons/right.svg"
            alt="Next"
            width={48}
            height={48}
            unoptimized
            className="h-8 w-8 2xl:h-9 2xl:w-9 min-[1920px]:h-10 min-[1920px]:w-10"
          />
        </button>
      </section>
    </main>
  );
}