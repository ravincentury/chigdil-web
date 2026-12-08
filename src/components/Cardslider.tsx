"use client";

import { Children, useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject, WheelEvent } from "react";
import Image from "next/image";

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

  const activeIndex = controlledActiveIndex ?? internalActiveIndex;

  const setActiveIndexValue = (index: number) => {
    if (controlledActiveIndex === undefined) {
      setInternalActiveIndex(index);
    }
    onActiveIndexChange?.(index);
  };

  const cards = Children.toArray(children);
  const totalCards = cards.length;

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

  const getMaxScrollLeft = (container: HTMLDivElement) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      return Math.max(0, container.scrollWidth - container.clientWidth);
    }

    const lastItem = container.children[totalCards - 1] as HTMLElement | undefined;
    if (!lastItem) {
      return Math.max(0, container.scrollWidth - container.clientWidth);
    }

    const lastItemRightEdge =
      lastItem.offsetLeft + lastItem.offsetWidth + paddingLeftPx;
    return Math.max(0, lastItemRightEdge - container.clientWidth);
  };

  const updateActiveIndex = () => {
    const container = scrollRef.current;
    if (!container) return;

    const maxScroll = getMaxScrollLeft(container);
    if (maxScroll > 0 && container.scrollLeft >= maxScroll - 2) {
      setActiveIndexValue(Math.max(0, totalCards - 1));
      return;
    }

    const items = Array.from(container.children) as HTMLElement[];
    const isMobile = window.innerWidth < 768;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const itemPos = item.offsetLeft;
      const distance = isMobile
        ? Math.abs(itemPos + item.offsetWidth / 2 - containerCenter)
        : Math.abs(itemPos - paddingLeftPx - container.scrollLeft);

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
    const item = container.children[clampedIndex] as HTMLElement | undefined;
    if (!item) return;

    const isMobile = window.innerWidth < 768;
    const maxScroll = getMaxScrollLeft(container);

    const rawTargetLeft = isMobile
      ? item.offsetLeft
      : item.offsetLeft - paddingLeftPx;

    const clampedTargetLeft = Math.max(0, Math.min(rawTargetLeft, maxScroll));

    container.scrollTo({
      left: clampedTargetLeft,
      behavior: "smooth",
    });
    setActiveIndexValue(clampedIndex);
  };

  const handleIndicatorClick = (index: number) => {
    if (onSelectCard) {
      onSelectCard(index);
    } else {
      scrollToCard(index);
    }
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
      const maxScroll = getMaxScrollLeft(container);
      container.scrollLeft = Math.max(
        0,
        Math.min(container.scrollLeft + event.deltaY, maxScroll)
      );
    }
  };

  return (
    <div ref={rootRef} className="relative w-full">
      {/* Cards Slider */}
      <div
        ref={scrollRef}
        onScroll={updateActiveIndex}
        onWheel={handleWheel}
        style={{
          paddingLeft: `${paddingLeftPx}px`,
        }}
        className="flex w-full snap-x snap-mandatory gap-[12px] overflow-x-auto scroll-smooth pr-6 scrollbar-hide md:snap-none md:gap-[32px] md:pr-0"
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
        {/* Diamond Indicators */}
        <div
          style={{ left: `${paddingLeftPx}px` }}
          className="absolute top-0 flex items-center gap-1"
        >
          {cards.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to card ${index + 1}`}
              aria-current={activeIndex === index ? "step" : undefined}
              onClick={() => handleIndicatorClick(index)}
              className="flex h-3 w-3 items-center justify-center"
            >
              <span
                className={`h-1.5 w-1.5 rotate-45 border border-[#aa391c] transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-[#aa391c] opacity-100"
                    : "bg-transparent opacity-50"
                }`}
              />
            </button>
          ))}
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