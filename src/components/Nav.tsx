"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Comfort", href: "/comfort" },
  { label: "Climate", href: "/climate" },
  { label: "Cuisine", href: "/cuisine" },
  { label: "Craft", href: "/craft" },
  { label: "Care", href: "/care" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isDarkPage = pathname === "/comfort" || pathname === "/booking";

  const textColor = isDarkPage ? "text-[#272727]" : "text-[#F8F1E7]";
  const mobileHeaderTextColor = menuOpen ? "text-[#272727]" : textColor;

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header
      className={`${
        menuOpen ? "fixed" : "absolute"
      } top-0 left-0 z-50 w-full bg-transparent`}
    >
      <nav className="relative z-50 flex min-h-[100px] w-full items-center justify-between px-5 sm:px-22 min-[840px]:grid min-[840px]:grid-cols-12 min-[840px]:px-20 xl:px-22 2xl:px-29">
        {/* Logo + Brand */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 min-[840px]:col-span-4">
          {/* Logo matra */}
          <Link
            href="/"
            aria-label="ChigDil home"
            onClick={() => setMenuOpen(false)}
            className="relative z-10 flex shrink-0 items-center min-[840px]:-translate-x-1"
          >
            <Image
              src="/assets/logo/ChigDil.png"
              alt="ChigDil Homestays Logo"
              width={118}
              height={179}
              unoptimized
              className="h-[136px] w-[90px] object-contain min-[840px]:h-[179px] min-[840px]:w-[118px]"
            />
          </Link>

          {/* Brand Name */}
          <div
            className={`-translate-y-7 flex shrink-0 flex-col items-start gap-0.5 whitespace-nowrap min-[840px]:h-auto min-[840px]:w-auto min-[840px]:flex-row min-[840px]:items-center min-[840px]:gap-1 min-[840px]:-translate-y-12 ${mobileHeaderTextColor}`}
          >
            <div className="flex items-center gap-1">
              <span className="font-moulin text-[15px] font-medium leading-none min-[840px]:text-[16px]">
                ChigDil
              </span>

              <span
                aria-hidden="true"
                className="hidden font-moulin -translate-y-0.5 text-[6px] leading-none min-[840px]:inline-block min-[840px]:-translate-y-1 min-[840px]:text-[7px]"
              >
                ◆
              </span>
            </div>

            <span className="font-moulin text-[15px] font-normal leading-none min-[840px]:text-[16px]">
              Rumbak Homestays
            </span>
          </div>
        </div>

        {/* Desktop Navigation (961px and above) */}
        <div
          className={`hidden min-[961px]:col-span-8 min-[961px]:flex -translate-y-12 shrink-0 items-center justify-end gap-4 lg:gap-5 xl:gap-9 ${textColor}`}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap font-neptune text-[14px] lg:text-[16px] leading-none hover:opacity-60 ${
                  isActive ? "font-bold" : "font-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/booking"
            aria-current={pathname === "/booking" ? "page" : undefined}
            className={`whitespace-nowrap font-neptune text-[14px] lg:text-[16px] leading-none hover:opacity-60 ${
              pathname === "/booking" ? "font-bold" : "font-light"
            }`}
          >
            Book Your Stay
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button (Up to 960px) */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`-translate-y-7 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center min-[840px]:col-span-8 min-[840px]:justify-self-end min-[840px]:-translate-y-12 min-[961px]:hidden ${mobileHeaderTextColor}`}
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="square"
              aria-hidden="true"
              className="h-7 w-7"
            >
              <path d="M5 5L19 19M19 5L5 19" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="square"
              aria-hidden="true"
              className="h-7 w-7"
            >
              <path d="M12 4V20M4 12H20" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile / Tablet Fullscreen Menu (Up to 960px) */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex min-h-screen w-full flex-col justify-center bg-[#F8F1E7] px-6 pt-24 pb-12 text-[#272727] transition-opacity duration-700 ease-in-out min-[961px]:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex w-full flex-col">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? "page" : undefined}
                className={`w-full border-b-1 border-[#AA391C] py-4 font-neptune text-[28px] ${
                  isActive ? "font-bold" : "font-normal"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/booking"
            onClick={() => setMenuOpen(false)}
            aria-current={pathname === "/booking" ? "page" : undefined}
            className={`w-full border-b-1 border-[#AA391C] py-4 font-neptune text-[28px] ${
              pathname === "/booking" ? "font-bold" : "font-normal"
            }`}
          >
            Book Your Stay
          </Link>
        </div>
      </div>
    </header>
  );
}
