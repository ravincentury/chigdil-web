"use client";

import { Children, useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject, WheelEvent } from "react";
import Image from "next/image";

const MAX_INDICATORS = 4;

type CardCarouselProps = {
  children: ReactNode;
  itemClassName?: string;
  paddingLeftPx?: number;
  externalScrollRef?: RefObject<HTMLDivElement | null>;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  onSelectCard?: (index: number) => void;
  arrowClassName?: string;
};

export default function CardCarousel({
  children,
  itemClassName = "w-[268px] shrink-0",
  paddingLeftPx = 96,
  externalScrollRef,
  activeIndex: controlledActiveIndex,
  onActiveIndexChange,
  onSelectCard,
  arrowClassName = "",
}: CardCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const internalScrollRef = useRef<HTMLDivElement>(null);
  const scrollRef = externalScrollRef ?? internalScrollRef;

  const [internalActiveIndex, setInternalActiveIndex] = useState(0);
  const [arrowRight, setArrowRight] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const activeIndex = controlledActiveIndex ?? internalActiveIndex;

  const setActiveIndexValue = (index: number) => {
    if (controlledActiveIndex === undefined) {
      setInternalActiveIndex(index);
    }
    onActiveIndexChange?.(index);
  };

  const cards = Children.toArray(children);
  const totalCards = cards.length;
  const indicatorCount = Math.min(totalCards, MAX_INDICATORS);
  const maxCardIndex = Math.max(totalCards - 1, 1);

  const activeDotIndex =
    totalCards <= indicatorCount
      ? activeIndex
      : Math.min(
          indicatorCount - 1,
          Math.round((activeIndex / maxCardIndex) * (indicatorCount - 1))
        );

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  useEffect(() => {
    const updateArrowPosition = () => {
      const root = rootRef.current;
      const track = scrollRef.current;
      if (!root || !track) return;

      const fourthCard = track.children[3] as HTMLElement | undefined;
      if (!fourthCard) {
        setArrowRight(null);
        return;
      }

      const rootRect = root.getBoundingClientRect();
      const fourthCardRect = fourthCard.getBoundingClientRect();

      const offsetFromRight = Math.max(
        0,
        Math.round(rootRect.right - fourthCardRect.right)
      );
      setArrowRight(offsetFromRight);
    };

    updateArrowPosition();

    const observer = new ResizeObserver(updateArrowPosition);
    if (rootRef.current) observer.observe(rootRef.current);
    if (scrollRef.current) observer.observe(scrollRef.current);

    window.addEventListener("resize", updateArrowPosition);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateArrowPosition);
    };
  }, [totalCards, paddingLeftPx, scrollRef]);

  const getCardPosition = (item: HTMLElement) => {
    const container = scrollRef.current;
    if (!container) return 0;

    return (
      item.getBoundingClientRect().left -
      container.getBoundingClientRect().left +
      container.scrollLeft
    );
  };

  const updateActiveIndex = () => {
    const container = scrollRef.current;
    if (!container) return;

    const items = Array.from(container.children) as HTMLElement[];
    const mobileView = window.innerWidth < 768;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const itemPos = getCardPosition(item);
      const distance = mobileView
        ? Math.abs(itemPos + item.offsetWidth / 2 - containerCenter)
        : Math.abs(itemPos - container.scrollLeft);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndexValue(closestIndex);
  };

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const clampedIndex = Math.max(0, Math.min(index, totalCards - 1));
    const item = container.children[clampedIndex] as HTMLElement;
    if (!item) return;

    setActiveIndexValue(clampedIndex);
    container.scrollTo({
      left: getCardPosition(item),
      behavior: "smooth",
    });
  };

  const handleIndicatorClick = (dotIndex: number) => {
    const targetCardIndex =
      totalCards <= indicatorCount
        ? dotIndex
        : indicatorCount === 1
          ? 0
          : Math.round((dotIndex / (indicatorCount - 1)) * (totalCards - 1));

    scrollToCard(targetCardIndex);
    onSelectCard?.(targetCardIndex);
  };

  const scrollPrevious = () => {
    scrollToCard(Math.max(activeIndex - 3, 0));
  };

  const scrollNext = () => {
    scrollToCard(Math.min(activeIndex + 3, totalCards - 1));
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    const container = scrollRef.current;
    if (!container) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      container.scrollLeft += event.deltaY;
    }
  };

  const endGapPx = isMobile
    ? 30
    : Math.max(18, Math.round(paddingLeftPx * 0.7));

  return (
    <div ref={rootRef} className="relative w-full">
      {/* Cards Slider */}
      <div
        ref={scrollRef}
        onScroll={updateActiveIndex}
        onWheel={handleWheel}
        style={{
          paddingLeft: `${paddingLeftPx}px`,
          paddingRight: `${endGapPx}px`,
        }}
        className="flex w-full snap-x snap-mandatory gap-[12px] overflow-x-auto scroll-smooth scrollbar-hide md:snap-none md:gap-[32px]"
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className={`snap-center md:snap-align-none ${itemClassName}`}
          >
            {card}
          </div>
        ))}
      </div>

      {/* Desktop Bottom Controls Area */}
      <div className="relative mt-6 hidden h-10 w-full md:block">
        {/* Diamond Indicators (Max 4) */}
        <div
          style={{ left: `${paddingLeftPx}px` }}
          className="absolute top-0 flex items-center gap-2"
        >
          {Array.from({ length: indicatorCount }).map((_, index) => {
            const isActive = activeDotIndex === index;

            return (
              <button
                key={`carousel-indicator-${index}`}
                type="button"
                aria-label={`Go to slide section ${index + 1}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => handleIndicatorClick(index)}
                className="flex h-3 w-3 items-center justify-center"
              >
                <span
                  className={`h-1.5 w-1.5 rotate-45 border border-[#aa391c] transition-all duration-300 ${
                    isActive
                      ? "bg-[#aa391c] opacity-100"
                      : "bg-transparent opacity-50"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Arrow Buttons (Desktop only) */}
        <div
          style={arrowRight !== null ? { right: `${arrowRight}px` } : undefined}
          className={`absolute right-0 top-0 flex w-[88px] shrink-0 items-center justify-between ${arrowClassName}`}
        >
          <button
            type="button"
            onClick={scrollPrevious}
            disabled={activeIndex === 0}
            aria-label="Previous cards"
            className="flex h-8 w-8 items-center justify-center"
          >
            <Image
              src="/assets/buttons/left-arrow.svg"
              alt="Previous Arrow"
              width={32}
              height={32}
              unoptimized
              className="h-8 w-8 object-contain"
            />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            disabled={activeIndex === totalCards - 1 || totalCards === 0}
            aria-label="Next cards"
            className="flex h-8 w-8 items-center justify-center"
          >
            <Image
              src="/assets/buttons/right-arrow.svg"
              alt="Next Arrow"
              width={32}
              height={32}
              unoptimized
              className="h-8 w-8 object-contain"
            />
          </button>
        </div>
      </div>
    </div>
  );
}