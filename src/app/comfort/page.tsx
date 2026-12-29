"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import CardSlider from "@/components/Cardslider";

const MOBILE_MAX_INDICATORS = 4;

const comfortLines = [
  "Whether visiting in winter for a chance to encounter the elusive show leopard",
  "or in summer to explore its mountain trails, Rumabak offers an intimate",
  "experience of the Himalayan wilderness. just a couple of hours from leh. it ",
  "it opens a window  into the landscope inhabited by snow leopard and their wild",
  "neighbours, and the lives of the people who have share this enivronment with",
  "wildlife for generations. Staying in a village homestay brings you closer to both.",
];

const slides = [
  {
    image: "/assets/comfort/comfort.jpg",
    mobileImage: "/assets/comfort/comfort-mb.png",
    title: "Closer in the Wild",
  },
  {
    image: "/assets/comfort/comfort2.png",
    mobileImage: "/assets/comfort/comfort2-mb.png",
    title: "",
  },
  {
    image: "/assets/comfort/comfort3.png",
    mobileImage: "/assets/comfort/comfort3-mb.png",
    title: "",
  },
  {
    image: "/assets/comfort/comfort4.png",
    mobileImage: "/assets/comfort/comfort-mb.png",
    title: "",
  },
];

const heritageMobileSlides = [
  { image: "/assets/comfort/hall-mb.png", alt: "Heritage slide 1" },
  { image: "/assets/comfort/heritage-mobile-2.png", alt: "Heritage slide 2" },
  { image: "/assets/comfort/heritage-mobile-3.png", alt: "Heritage slide 3" },
  { image: "/assets/comfort/heritage-mobile-4.png", alt: "Heritage slide 4" },
];

const comfortCards = [
  { id: 1, name: "Samstan Dolma", image: "/assets/cards/legends/samstan.png" },
  { id: 2, name: "Sonam Palmo", image: "/assets/cards/legends/sonam.png" },
  { id: 3, name: "Padma Dolma", image: "/assets/cards/legends/padma.png" },
  { id: 4, name: "Tashi Tsomo", image: "/assets/cards/legends/tashi.png" },
  { id: 5, name: "Tsering Dolma", image: "/assets/cards/legends/tsering.png" },
  { id: 6, name: "Phunchok Dolma", image: "/assets/cards/legends/phunchok.png" },
  { id: 7, name: "Chewang Lamo", image: "/assets/cards/legends/chewang.png" },
  { id: 8, name: "Chamba Charol", image: "/assets/cards/legends/chamba.png" },
  { id: 9, name: "Tsering Yangskit", image: "/assets/cards/legends/yangskit.png" },
];

function getResponsivePaddingLeft(width: number): number {
  if (width >= 1920) return 176;
  if (width >= 1536) return 128;
  if (width >= 1440) return 96;
  if (width >= 1280) return 96;
  if (width >= 1024) return 96;
  if (width >= 768) return 96;

  const cardWidth = Math.min(377, width - 56);
  return Math.max(28, Math.round((width - cardWidth) / 2));
}

export default function ComfortPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [activeHeritageSlide, setActiveHeritageSlide] = useState(0);
  const [paddingLeftPx, setPaddingLeftPx] = useState<number>(96);
  const mobileSliderRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[activeSlide % slides.length];
  const currentHeritageSlide =
    heritageMobileSlides[activeHeritageSlide % heritageMobileSlides.length];

  const totalComfortCards = comfortCards.length;
  const mobileIndicatorCount = Math.min(totalComfortCards, MOBILE_MAX_INDICATORS);
  const maxComfortCardIndex = Math.max(totalComfortCards - 1, 1);

  const activeMobileDotIndex =
    totalComfortCards <= mobileIndicatorCount
      ? activeCardIndex
      : Math.min(
          mobileIndicatorCount - 1,
          Math.round(
            (activeCardIndex / maxComfortCardIndex) * (mobileIndicatorCount - 1)
          )
        );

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
    const clampedIndex = Math.max(0, Math.min(index, comfortCards.length - 1));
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

  const handleMobileDotClick = (dotIndex: number) => {
    const targetCardIndex =
      totalComfortCards <= mobileIndicatorCount
        ? dotIndex
        : mobileIndicatorCount === 1
          ? 0
          : Math.round(
              (dotIndex / (mobileIndicatorCount - 1)) * (totalComfortCards - 1)
            );

    scrollToMobileCard(targetCardIndex);
  };

  const handleMobileCardPrev = () => {
    scrollToMobileCard(activeCardIndex - 1);
  };

  const handleMobileCardNext = () => {
    scrollToMobileCard(activeCardIndex + 1);
  };

  const previousHeritageSlide = () => {
    setActiveHeritageSlide((prev) =>
      prev === 0 ? heritageMobileSlides.length - 1 : prev - 1
    );
  };

  const nextHeritageSlide = () => {
    setActiveHeritageSlide((prev) =>
      prev === heritageMobileSlides.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <main className="w-full bg-[#F8F1E7] text-[#555555]">
      {/* DESKTOP HERO SECTION */}
      <section className="relative hidden h-screen min-h-[650px] w-full overflow-hidden md:block 2xl:min-h-[850px] min-[1920px]:min-h-[1000px]">
        <img
          src={currentSlide.image}
          alt={currentSlide.title || "Comfort slide"}
          className="h-full w-full object-cover object-center"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/25 to-black/25"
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
                {comfortLines.map((line, index) => (
                  <span key={index} className="block">
                    {line}
                  </span>
                ))}
              </p>

              <div className="mt-10 flex items-center gap-2.5 2xl:mt-12 min-[1920px]:mt-14">
                {slides.map((_, index) => (
                  <button
                    key={`desktop-slide-${index}`}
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
            key={`mobile-hero-img-${activeSlide}`}
            src={currentSlide.mobileImage || currentSlide.image}
            alt={currentSlide.title || "More Than Just a Homestay"}
            className="block h-auto w-full object-cover object-center"
          />
        </div>

        {/* Dots & Arrows — 12-col grid */}
        <div className="mt-6 grid w-full grid-cols-12 items-center px-7">
          <div className="col-span-6 flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={`mobile-slide-${index}`}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "step" : undefined}
                className="flex h-3 w-3 items-center justify-center"
              >
                <span
                  className={`h-2 w-2 rotate-45 transition-all duration-300 ${
                    activeSlide === index ? "bg-[#AA391C]" : "bg-[#D9D9D9]/70"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="col-span-6 flex items-center justify-end gap-1.5">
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
                className="h-7 w-7 object-contain"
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
                className="h-7 w-7 object-contain"
              />
            </button>
          </div>
        </div>

        {/* Hero Text — 12-col grid */}
        <div className="grid w-full grid-cols-12 px-7 pb-8 pt-8 text-left">
          <div className="col-span-12">
            <h1 className="max-w-[260px] font-moulin text-[28px] font-medium leading-[120%] text-[#555555]">
              {currentSlide.title || "More Than Just a Homestay"}
            </h1>

            <p className="mt-3 font-neptune text-[15px] leading-[1.6] text-[#555555]">
             Whether visiting in winter for a chance to encounter the elusive show leopard or in summer to expolre its mountain trails, Rumbak offers an intimate experience of the Himalayan wilderness. Just a couple of hours from leh. it opens a window into the landscope inhabited by snow leopard and their wild neighbours, and the lives of the people who have shared this enivronment with wildlife for generations. Staying in a village homestay brings you closer to both. 
            </p>
          </div>
        </div>
      </section>

      {/* CONNECT + CARDS WRAPPER */}
      <div className="flex w-full flex-col bg-[#f8f1e7]">
        {/* CONNECT TEXT SECTION — 12-col Grid on all screens */}
        <section className="order-2 w-full px-7 pt-5 pb-12 md:order-1 md:px-24 md:pt-24 md:pb-12 2xl:px-32 2xl:pt-28 2xl:pb-14 min-[1920px]:px-[176px] min-[1920px]:pt-32 min-[1920px]:pb-16">
          <div className="grid w-full grid-cols-12 items-start gap-y-3 md:gap-8">
            <h2 className="col-span-12 font-moulin text-[28px] font-medium leading-[120%] text-[#555] md:col-span-6 md:text-[32px] md:leading-[150%] 2xl:text-[36px] min-[1920px]:text-[40px]">
              <span className="block md:inline">The Hots Behind Rumbak's Hospitality</span>{" "}
              {/* <span className="block sm:inline">Hospitality</span> */}
            </h2>

            <p className="col-span-12 font-neptune text-[16px] leading-[150%] tracking-normal text-[#555555] md:col-span-6 2xl:text-[17px] min-[1920px]:text-lg">
              Ladakh is renowned for its warmth and hospitality, and the women of Rumabak embody this tradition beatifully. For nearly three decades, they have welcomed travellers into their homes with remarkable generosity and care. Their experience and understanding of guests have shaped the village's homestay tradition. More than providing a place to stay, they offer a personal connection with the people and everyday life of this mountain community.
            </p>
          </div>
        </section>

        {/* COMFORT CARDS SECTION */}
        <section className="order-1 w-full overflow-x-clip pt-8 pb-2 md:order-2 md:pt-0 md:pb-16">
          <CardSlider
            paddingLeftPx={paddingLeftPx}
            paddingRightPx={paddingLeftPx}
            externalScrollRef={mobileSliderRef}
            activeIndex={activeCardIndex}
            onActiveIndexChange={setActiveCardIndex}
            itemClassName="w-[min(377px,calc(100vw-56px))] shrink-0"
          >
            {comfortCards.map((card) => (
              <div
                key={card.id}
                className="relative w-full overflow-hidden md:aspect-[268/426]"
              >
                <img
                  src={card.image}
                  alt={card.name}
                  className="h-auto w-full object-contain md:h-full md:object-cover"
                />
              </div>
            ))}
          </CardSlider>

          {/* Mobile Diamond Indicators + Arrows — 12-col grid */}
          <div className="mt-6 grid w-full grid-cols-12 items-center px-7 md:hidden">
            <div className="col-span-6 flex items-center gap-2">
              {Array.from({ length: mobileIndicatorCount }).map((_, index) => {
                const isActive = activeMobileDotIndex === index;

                return (
                  <button
                    key={`mobile-card-indicator-${index}`}
                    type="button"
                    aria-label={`Go to card section ${index + 1}`}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => handleMobileDotClick(index)}
                    className="flex h-3 w-3 items-center justify-center"
                  >
                    <span
                      className={`h-2 w-2 rotate-45 transition-all duration-300 ${
                        isActive ? "bg-[#aa391c]" : "bg-[#D9D9D9]/70"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="col-span-6 flex items-center justify-end gap-1.5">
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
                  className="h-7 w-7 object-contain"
                />
              </button>

              <button
                type="button"
                onClick={handleMobileCardNext}
                disabled={activeCardIndex === comfortCards.length - 1}
                aria-label="Next card"
                className="flex h-8 w-8 items-center justify-center"
              >
                <Image
                  src="/assets/buttons/right-arrow.svg"
                  alt="Next Arrow"
                  width={48}
                  height={48}
                  unoptimized
                  className="h-7 w-7 object-contain"
                />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* MOBILE HERITAGE IMAGE + CONTROLS */}
      <section className="w-full bg-[#f8f1e7] pt-6 md:hidden">
        <div className="relative w-full overflow-hidden">
          <img
            key={`mobile-heritage-img-${activeHeritageSlide}`}
            src={currentHeritageSlide.image}
            alt={currentHeritageSlide.alt}
            className="block h-auto w-full object-cover"
          />
        </div>

        {/* Dots & Arrows — 12-col grid */}
        <div className="mt-6 grid w-full grid-cols-12 items-center px-7">
          <div className="col-span-6 flex items-center gap-2">
            {heritageMobileSlides.map((_, index) => (
              <button
                key={`mobile-heritage-${index}`}
                type="button"
                aria-label={`Go to heritage slide ${index + 1}`}
                aria-current={activeHeritageSlide === index ? "step" : undefined}
                onClick={() => setActiveHeritageSlide(index)}
                className="flex h-3 w-3 items-center justify-center"
              >
                <span
                  className={`h-2 w-2 rotate-45 transition-all duration-300 ${
                    activeHeritageSlide === index
                      ? "bg-[#aa391c]"
                      : "bg-[#D9D9D9]/70"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="col-span-6 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={previousHeritageSlide}
              aria-label="Previous heritage slide"
              className="flex h-8 w-8 items-center justify-center"
            >
              <Image
                src="/assets/buttons/left-arrow.svg"
                alt="Previous Arrow"
                width={48}
                height={48}
                unoptimized
                className="h-7 w-7 object-contain"
              />
            </button>

            <button
              type="button"
              onClick={nextHeritageSlide}
              aria-label="Next heritage slide"
              className="flex h-8 w-8 items-center justify-center"
            >
              <Image
                src="/assets/buttons/right-arrow.svg"
                alt="Next Arrow"
                width={48}
                height={48}
                unoptimized
                className="h-7 w-7 object-contain"
              />
            </button>
          </div>
        </div>
      </section>

      {/* A RENEWED LIVING HERITAGE SECTION — 12-col Grid on all screens */}
      <section className="w-full bg-[#f8f1e7] px-7 pt-[40px] pb-6 md:px-24 md:py-10 2xl:px-32 2xl:py-16 min-[1920px]:px-[176px] min-[1920px]:py-20">
        <div className="grid w-full grid-cols-12 items-start gap-y-[12px] md:gap-8">
          <h2 className="col-span-12 font-moulin text-[32px] font-medium leading-[1.15] tracking-tight text-[#555555] md:col-span-6 2xl:text-[36px] min-[1920px]:text-[40px]">
            <span className="block md:inline">Comfort Rooted in</span>
            <span className="block md:inline"> Tradition</span>
          </h2>

          <p className="col-span-12 font-neptune text-[16px] leading-[150%] tracking-normal text-[#555555] md:col-span-6 2xl:text-[17px] min-[1920px]:text-lg">
           Our rooms bring together the character of traditional ladakhi homes and the comfort of a thoughtfully prepared stay. Handwoven Chhalli carpets. traditional ceilings crafted from local willow wood and dzems. handmade wooden barrels given a new purpose, retain a sense of local craftsmanship. Even the dry toilets have been thoughtfully improved to offer greater while respecting the mountain enivronment.
          </p>
        </div>

        <div className="mt-20 h-[0.5px] w-full bg-[#AA391C] md:hidden" />
      </section>

      {/* FULL WIDTH HALL IMAGE */}
      <section className="relative hidden w-full overflow-hidden md:block">
        <img
          src="/assets/comfort/hall.jpg"
          alt="Hall image"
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
