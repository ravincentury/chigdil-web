"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import Image from "next/image";

const MAX_INDICATORS = 4;

type CardCarouselProps = {
  children: ReactNode;
  itemClassName?: string;
  paddingLeftPx?: number;
  paddingRightPx?: number;
  externalScrollRef?: RefObject<HTMLDivElement | null>;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  onSelectCard?: (index: number) => void;
  arrowClassName?: string;
};

function getAlignedSidePadding(width: number): number {
  if (width >= 1920) return 176;
  if (width >= 1536) return 116; // matches 2xl:px-29 in Navbar
  if (width >= 1280) return 88; // matches xl:px-22 in Navbar
  if (width >= 768) return 80; // matches md/840px px-20 in Navbar
  return 28; // matches mobile px-7
}

export default function CardCarousel({
  children,
  itemClassName = "w-[268px] shrink-0",
  paddingLeftPx,
  paddingRightPx,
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
  const [sidePadding, setSidePadding] = useState<number>(() =>
    typeof window !== "undefined" ? getAlignedSidePadding(window.innerWidth) : 80
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const activeIndex = controlledActiveIndex ?? internalActiveIndex;
  const resolvedLeftPadding = paddingLeftPx ?? sidePadding;
  const resolvedRightPadding = paddingRightPx ?? sidePadding;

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

  const syncScrollButtonStates = useCallback(() => {
    const container = scrollRef.current;
    if (!container) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }

    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    );
    setCanScrollPrev(container.scrollLeft > 2);
    setCanScrollNext(container.scrollLeft < maxScrollLeft - 2);
  }, [scrollRef]);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setSidePadding(getAlignedSidePadding(width));
      syncScrollButtonStates();
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [syncScrollButtonStates]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      syncScrollButtonStates();
    });

    return () => cancelAnimationFrame(rafId);
  }, [
    resolvedLeftPadding,
    resolvedRightPadding,
    itemClassName,
    totalCards,
    syncScrollButtonStates,
  ]);

  const getCardPosition = (item: HTMLElement) => {
    const container = scrollRef.current;
    if (!container) return 0;

    return (
      item.getBoundingClientRect().left -
      container.getBoundingClientRect().left +
      container.scrollLeft -
      resolvedLeftPadding
    );
  };

  const getCurrentStartCardIndex = () => {
    const container = scrollRef.current;
    if (!container) return 0;

    const items = Array.from(container.children) as HTMLElement[];
    let closestIndex = 0;
    let minDiff = Infinity;

    items.forEach((item, index) => {
      const cardStart = getCardPosition(item);
      const diff = Math.abs(cardStart - container.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = index;
      }
    });

    return closestIndex;
  };

  const updateActiveIndex = () => {
    const container = scrollRef.current;
    if (!container) return;

    syncScrollButtonStates();

    const items = Array.from(container.children) as HTMLElement[];
    const mobileView = window.innerWidth < 768;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const itemPos = getCardPosition(item) + resolvedLeftPadding;
      const distance = mobileView
        ? Math.abs(itemPos + item.offsetWidth / 2 - containerCenter)
        : Math.abs(itemPos - resolvedLeftPadding - container.scrollLeft);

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

    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    );
    const targetLeft = Math.max(
      0,
      Math.min(getCardPosition(item), maxScrollLeft)
    );

    setActiveIndexValue(clampedIndex);
    container.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });

    setTimeout(() => {
      syncScrollButtonStates();
    }, 350);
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
    const container = scrollRef.current;
    if (!container || container.scrollLeft <= 2) return;

    const currentStart = getCurrentStartCardIndex();
    const targetIndex = Math.max(currentStart - 4, 0);
    scrollToCard(targetIndex);
  };

  const scrollNext = () => {
    const container = scrollRef.current;
    if (!container) return;

    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    );
    if (container.scrollLeft >= maxScrollLeft - 2) return;

    const currentStart = getCurrentStartCardIndex();
    const targetIndex = Math.min(currentStart + 4, totalCards - 1);
    scrollToCard(targetIndex);
  };

  const effectiveRightPadding = isMobile
    ? Math.max(28, resolvedRightPadding)
    : resolvedRightPadding;

  return (
    <div ref={rootRef} className="relative w-full">
      {/* Cards Slider — mobile swipe + desktop horizontal grid */}
      <div
        ref={scrollRef}
        onScroll={updateActiveIndex}
        style={{
          paddingLeft: `${resolvedLeftPadding}px`,
          paddingRight: `${effectiveRightPadding}px`,
          scrollPaddingLeft: `${resolvedLeftPadding}px`,
        }}
        className="flex w-full gap-[12px] overflow-x-auto scroll-smooth snap-x snap-mandatory touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-flow-col md:auto-cols-[calc((100%-96px)/4)] md:gap-[32px]"
      >
        {cards.map((card, index) => (
          <div key={index} className={`${itemClassName} snap-start md:w-full`}>
            {card}
          </div>
        ))}
      </div>

      {/* Desktop 12-Column Bottom Controls Area */}
      <div
        style={{
          paddingLeft: `${resolvedLeftPadding}px`,
          paddingRight: `${resolvedRightPadding}px`,
        }}
        className="mt-6 hidden w-full md:grid md:grid-cols-12 md:items-center md:gap-[32px]"
      >
        {/* Diamond Indicators (Max 4) — aligned with 1st card left edge */}
        <div className="col-span-6 flex items-center gap-1">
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
                  className={`h-1.5 w-1.5 rotate-45 border-[#aa391c] transition-all duration-300 ${
                    isActive
                      ? "bg-[#aa391c] opacity-100"
                      : "bg-[#D9D9D9]/70"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Arrow Buttons (Desktop only) — aligned with 4th card right edge */}
        <div
          className={`col-span-6 flex items-center justify-end gap-[24px] ${arrowClassName}`}
        >
          <button
            type="button"
            onClick={scrollPrevious}
            disabled={!canScrollPrev}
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
            disabled={!canScrollNext}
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
