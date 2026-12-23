"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";



const TARIFFS_PDF_URL = "/assets/booking/tariffs.pdf";
const LADAKH_CALENDAR_URL = "/assets/booking/Monastic-Festival-Calendar.pdf";
const LADAKH_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Rumbak,Ladakh";


const SEASON_IMAGES = [
  { src: "/assets/booking/season.jpg", alt: "Pick Your Season" },
  { src: "/assets/booking/season-2.jpg", alt: "Trans-Himalayas Season" },
];

const mobileSeasonSlides = [
  { src: "/assets/booking/season-mb.jpg", alt: "Pick Your Season 1" },
  { src: "/assets/booking/season-2-mb.jpg", alt: "Pick Your Season 2" },
  { src: "/assets/booking/season-3-mb.jpg", alt: "Pick Your Season 3" },
  { src: "/assets/booking/season-4-mb.jpg", alt: "Pick Your Season 4" },
];

const stayIncludes = [
  { label: "Breakfast", icon: "/assets/booking/breakfast.svg" },
  { label: "Tea", icon: "/assets/booking/tea.svg" },
  { label: "Snacks", icon: "/assets/booking/snacks.svg" },
  { label: "Warmth", icon: "/assets/booking/warmth.svg" },
  { label: "Healthcare", icon: "/assets/booking/healthcare.svg" },
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const ROOM_OPTIONS = [
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
  { label: "10", value: 10 },
  { label: "11", value: 11 },
  { label: "12", value: 12 },
];

const INPUT_BASE_CLASS =
  "w-full border-b border-[#AA391C] bg-transparent py-2.5 font-neptune text-[16px] text-[#555] placeholder:text-[#555] focus:border-[#AA391C] focus:outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#555] [&:-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s]";
  

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseISODate(value: string): Date | null {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatDisplayDate(value: string): string {
  const parsed = parseISODate(value);
  if (!parsed) return "";
  return `${parsed.getDate()} ${MONTHS[parsed.getMonth()].slice(0, 3)} ${parsed.getFullYear()}`;
}

export default function BookingPage() {
  const [today, setToday] = useState<Date | null>(null);
  const [activeCalendar, setActiveCalendar] = useState<"checkIn" | "checkOut" | null>(null);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);
  const [seasonIndex, setSeasonIndex] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(0);

  useEffect(() => {
    const current = startOfDay(new Date());
    setToday(current);
    setViewYear(current.getFullYear());
    setViewMonth(current.getMonth());
  }, []);

useEffect(() => {
    if (statusMessage?.type !== "success") return;

    const timer = setTimeout(() => {
      setStatusMessage(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [statusMessage]);

  const calendarWrapperRef = useRef<HTMLDivElement>(null);
  const guestsWrapperRef = useRef<HTMLDivElement>(null);
  const roomsWrapperRef = useRef<HTMLDivElement>(null);

  const [adults, setAdults] = useState(0);
  const [childrenCount, setChildrenCount] = useState(0);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    nationality: "",
    checkIn: "",
    checkOut: "",
    rooms: 0,
    message: "",
  });

  const checkInDate = useMemo(() => parseISODate(formData.checkIn), [formData.checkIn]);
  const checkOutDate = useMemo(() => parseISODate(formData.checkOut), [formData.checkOut]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        calendarWrapperRef.current &&
        !calendarWrapperRef.current.contains(target)
      ) {
        setActiveCalendar(null);
      }
      if (guestsWrapperRef.current && !guestsWrapperRef.current.contains(target)) {
        setGuestsOpen(false);
      }
      if (roomsWrapperRef.current && !roomsWrapperRef.current.contains(target)) {
        setRoomsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(viewYear, viewMonth, day));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const openCalendar = (field: "checkIn" | "checkOut") => {
    setGuestsOpen(false);
    setRoomsOpen(false);
    if (activeCalendar === field) {
      setActiveCalendar(null);
      return;
    }
    const baseDate =
      field === "checkOut"
        ? checkOutDate || checkInDate || today || new Date()
        : checkInDate || today || new Date();
    setViewYear(baseDate.getFullYear());
    setViewMonth(baseDate.getMonth());
    setActiveCalendar(field);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (date: Date) => {
    if (today && date < today) return;

    if (activeCalendar === "checkIn") {
      const nextCheckIn = toISODate(date);
      const shouldResetCheckOut = checkOutDate && date >= checkOutDate;
      setFormData((prev) => ({
        ...prev,
        checkIn: nextCheckIn,
        checkOut: shouldResetCheckOut ? "" : prev.checkOut,
      }));
      setActiveCalendar("checkOut");
    } else if (activeCalendar === "checkOut") {
      if (checkInDate && date <= checkInDate) {
        setFormData((prev) => ({
          ...prev,
          checkIn: toISODate(date),
          checkOut: "",
        }));
        return;
      }
      setFormData((prev) => ({
        ...prev,
        checkOut: toISODate(date),
      }));
      setActiveCalendar(null);
    }
  };

  const totalGuests = adults + childrenCount;

  const guestsSummary = useMemo(() => {
    if (adults === 0 && childrenCount === 0) return "";
    const parts: string[] = [];
    if (adults > 0) parts.push(`${adults} ${adults === 1 ? "Adult" : "Adults"}`);
    if (childrenCount > 0) {
      parts.push(`${childrenCount} ${childrenCount === 1 ? "Child" : "Children"}`);
    }
    return parts.join(", ");
  }, [adults, childrenCount]);

  const selectedRoomLabel = useMemo(() => {
    const found = ROOM_OPTIONS.find((opt) => opt.value === formData.rooms);
    return found ? found.label : "";
  }, [formData.rooms]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.nationality.trim() ||
      !formData.checkIn ||
      !formData.checkOut ||
      totalGuests < 1 ||
      formData.rooms < 1
    ) {
      setStatusMessage({
        type: "error",
        text: "Please fill in all required fields (including dates, guests, and rooms).",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          nationality: formData.nationality.trim(),
          guests: totalGuests,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          rooms: formData.rooms,
          message: formData.message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatusMessage({
          type: "error",
          text: data.message || "Failed to submit booking.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message || "Booking submitted successfully!",
      });

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        nationality: "",
        checkIn: "",
        checkOut: "",
        rooms: 0,
        message: "",
      });
      setAdults(0);
      setChildrenCount(0);
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while submitting booking. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewTariffs = () => {
    window.open(TARIFFS_PDF_URL, "_blank", "noopener,noreferrer");
  };

  const handleViewCalendar = () => {
    window.open(LADAKH_CALENDAR_URL, "_blank", "noopener,noreferrer");
  };

  const handleViewMaps = () => {
    window.open(LADAKH_MAP_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="w-full bg-[#F8F1E7] text-[#555555]">
     {/* TOP BOOKING SECTION WITH SEPARATE MOBILE & DESKTOP BACKGROUND */}
      <section className="relative w-full pt-[180px] pb-16 md:pt-[220px] md:pb-24 2xl:pt-[240px] 2xl:pb-28">
        {/* Mobile Background */}
        <img
          src="/assets/booking/booking-mb.jpg"
          alt="Booking background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center md:hidden"
        />
        {/* Desktop Background */}
        <img
          src="/assets/booking/booking.jpg"
          alt="Booking background"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-center md:block"
        />

        {/* Container aligned with Logo & ComfortPage on both Mobile & Desktop */}
        <div className="relative z-10 w-full px-7 md:px-16 2xl:px-24 min-[1920px]:px-32">
          <div className="grid w-full grid-cols-1 items-start gap-12 md:translate-x-8 lg:grid-cols-12 lg:gap-12 2xl:gap-16 min-[1920px]:translate-x-12">
            {/* LEFT COLUMN: BOOK YOUR STAY FORM */}
            <div className="lg:col-span-7">
              <h1 className="font-moulin text-[28px] font-medium leading-[120%] text-[#555] md:text-[32px] 2xl:text-[36px] min-[1920px]:text-[40px]">
                Book Your Stay
              </h1>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Full Name"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className={INPUT_BASE_CLASS}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={INPUT_BASE_CLASS}
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className={INPUT_BASE_CLASS}
                    />
                  </div>

                  {/* Nationality */}
                  <div>
                    <input
                      id="nationality"
                      name="nationality"
                      type="text"
                      placeholder="Nationality"
                      value={formData.nationality}
                      onChange={(e) =>
                        setFormData({ ...formData, nationality: e.target.value })
                      }
                      className={INPUT_BASE_CLASS}
                    />
                  </div>

                 {/* CUSTOM CHECK-IN & CHECK-OUT (Matches exact line width on mobile & large screens) */}
<div
  ref={calendarWrapperRef}
  className="grid grid-cols-1 gap-x-8 gap-y-6 sm:col-span-2 sm:grid-cols-2"
>
{/* Check In */}
  <div className="relative">
    <button
      type="button"
      onClick={() => openCalendar("checkIn")}
      aria-expanded={activeCalendar === "checkIn"}
      className="block w-full border-b border-[#AA391C] bg-transparent py-2.5 text-left font-neptune text-[16px] focus:border-[#AA391C] focus:outline-none"
    >
      <span
        className={
          formData.checkIn ? "text-[#272727]" : "text-[#555555]"
        }
      >
        {formData.checkIn
          ? formatDisplayDate(formData.checkIn)
          : "Check In"}
      </span>
    </button>

    {activeCalendar === "checkIn" && (
      <div className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden bg-[#F8F1E7] p-3.5 shadow-lg sm:p-4 2xl:p-5">
        {/* Month Header */}
        <div className="flex items-center justify-between border-b border-[#AA391C]/20 pb-2 2xl:pb-2.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Previous month"
            className="flex h-6 w-6 items-center justify-center transition-opacity hover:opacity-70 sm:h-7 sm:w-7"
          >
            <Image
              src="/assets/buttons/left-arrow.svg"
              alt="Previous"
              width={16}
              height={16}
              unoptimized
              className="h-3.5 w-3.5 object-contain sm:h-4 sm:w-4"
            />
          </button>

          <span className="font-moulin text-xs font-medium text-[#272727] sm:text-sm 2xl:text-[15px]">
            {MONTHS[viewMonth]} {viewYear}
          </span>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Next month"
            className="flex h-6 w-6 items-center justify-center transition-opacity hover:opacity-70 sm:h-7 sm:w-7"
          >
            <Image
              src="/assets/buttons/right-arrow.svg"
              alt="Next"
              width={16}
              height={16}
              unoptimized
              className="h-3.5 w-3.5 object-contain sm:h-4 sm:w-4"
            />
          </button>
        </div>

        {/* Sun, Mon... in Moulin */}
        <div className="mt-2 grid grid-cols-7 text-center">
          {DAYS_OF_WEEK.map((day) => (
            <div
              key={day}
              className="py-0.5 font-moulin text-[10px] font-medium text-[#AA391C] sm:text-[11px] 2xl:text-xs"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Date numbers in Neptune */}
        <div className="mt-1 grid grid-cols-7 gap-y-0.5 text-center">
          {calendarDays.map((date, index) => {
            if (!date) {
              return (
                <div
                  key={`empty-${index}`}
                  className="h-8 sm:h-8 2xl:h-9"
                />
              );
            }

            const isPast = today ? date < today : false;
            const isStart = isSameDay(date, checkInDate);
            const isEnd = isSameDay(date, checkOutDate);
            const isSelected = isStart || isEnd;
            const isInRange =
              checkInDate &&
              checkOutDate &&
              date > checkInDate &&
              date < checkOutDate;

            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => handleSelectDate(date)}
                className={`flex h-8 items-center justify-center font-neptune text-xs transition-colors sm:h-8 2xl:h-9 2xl:text-[13px] ${
                  isPast
                    ? "cursor-not-allowed text-[#555555]/30"
                    : isSelected
                      ? "bg-[#AA391C] font-medium text-[#F8F1E7]"
                      : isInRange
                        ? "bg-[#AA391C]/15 text-[#272727]"
                        : "text-[#272727] hover:bg-[#AA391C]/15"
                }`}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    )}
  </div>


{/* Check Out */}
  <div className="relative">
    <button
      type="button"
      onClick={() => openCalendar("checkOut")}
      aria-expanded={activeCalendar === "checkOut"}
      className="block w-full border-b border-[#AA391C] bg-transparent py-2.5 text-left font-neptune text-[16px] focus:border-[#AA391C] focus:outline-none"
    >
      <span
        className={
          formData.checkOut ? "text-[#272727]" : "text-[#555555]/80"
        }
      >
        {formData.checkOut
          ? formatDisplayDate(formData.checkOut)
          : "Check Out"}
      </span>
    </button>

    {activeCalendar === "checkOut" && (
      <div className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden bg-[#F8F1E7] p-3.5 shadow-lg sm:p-4 2xl:p-5">
        {/* Month Header */}
        <div className="flex items-center justify-between border-b border-[#AA391C]/20 pb-2 2xl:pb-2.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Previous month"
            className="flex h-6 w-6 items-center justify-center transition-opacity hover:opacity-70 sm:h-7 sm:w-7"
          >
            <Image
              src="/assets/buttons/left-arrow.svg"
              alt="Previous"
              width={16}
              height={16}
              unoptimized
              className="h-3.5 w-3.5 object-contain sm:h-4 sm:w-4"
            />
          </button>

          <span className="font-moulin text-xs font-medium text-[#272727] sm:text-sm 2xl:text-[15px]">
            {MONTHS[viewMonth]} {viewYear}
          </span>

          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Next month"
            className="flex h-6 w-6 items-center justify-center transition-opacity hover:opacity-70 sm:h-7 sm:w-7"
          >
            <Image
              src="/assets/buttons/right-arrow.svg"
              alt="Next"
              width={16}
              height={16}
              unoptimized
              className="h-3.5 w-3.5 object-contain sm:h-4 sm:w-4"
            />
          </button>
        </div>

        {/* Sun, Mon... in Moulin */}
        <div className="mt-2 grid grid-cols-7 text-center">
          {DAYS_OF_WEEK.map((day) => (
            <div
              key={day}
              className="py-0.5 font-moulin text-[10px] font-medium text-[#AA391C] sm:text-[11px] 2xl:text-xs"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Date numbers in Neptune */}
        <div className="mt-1 grid grid-cols-7 gap-y-0.5 text-center">
          {calendarDays.map((date, index) => {
            if (!date) {
              return (
                <div
                  key={`empty-${index}`}
                  className="h-8 sm:h-8 2xl:h-9"
                />
              );
            }

            const isPast = today ? date < today : false;
            const isBeforeCheckIn =
              checkInDate !== null && date <= checkInDate;
            const isDisabled = isPast || isBeforeCheckIn;

            const isStart = isSameDay(date, checkInDate);
            const isEnd = isSameDay(date, checkOutDate);
            const isSelected = isStart || isEnd;
            const isInRange =
              checkInDate &&
              checkOutDate &&
              date > checkInDate &&
              date < checkOutDate;

            return (
              <button
                key={date.toISOString()}
                type="button"
                disabled={isDisabled}
                onClick={() => handleSelectDate(date)}
                className={`flex h-8 items-center justify-center font-neptune text-xs transition-colors sm:h-8 2xl:h-9 2xl:text-[13px] ${
                  isDisabled
                    ? "cursor-not-allowed text-[#555555]/30"
                    : isSelected
                      ? "bg-[#AA391C] font-medium text-[#F8F1E7]"
                      : isInRange
                        ? "bg-[#AA391C]/15 text-[#272727]"
                        : "text-[#272727] hover:bg-[#AA391C]/15"
                }`}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    )}
  </div>

</div>

{/* GUESTS CUSTOM DROPDOWN (Matches exact underline width on mobile & large screens) */}
<div ref={guestsWrapperRef} className="relative">
  <button
    type="button"
    onClick={() => {
      setActiveCalendar(null);
      setRoomsOpen(false);
      setGuestsOpen((prev) => !prev);
    }}
    aria-expanded={guestsOpen}
    className="flex w-full items-center justify-between border-b border-[#AA391C] bg-transparent py-2.5 text-left font-neptune text-[16px] focus:border-[#AA391C] focus:outline-none"
  >
    <span
      className={
        guestsSummary ? "text-[#272727]" : "text-[#555555]/80"
      }
    >
      {guestsSummary || "Guests"}
    </span>
    <Image
      src="/assets/booking/down-arrow.svg"
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
      unoptimized
      className={`h-4 w-4 object-contain transition-transform duration-200 ${
        guestsOpen ? "rotate-180" : ""
      }`}
    />
  </button>

  {guestsOpen && (
    <div className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden bg-[#F8F1E7] p-3.5 shadow-lg sm:p-4 2xl:p-5">
      <div className="divide-y divide-[#AA391C]/20">
        {/* Adults Row */}
        <div className="flex items-center justify-between pb-3 2xl:pb-3.5">
          <div>
            <p className="font-moulin text-sm font-medium text-[#272727] 2xl:text-[15px]">
              Adults
            </p>
            <p className="mt-0.5 font-neptune text-xs text-[#555555]/80">
              Ages 12 or above
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {adults > 0 && (
              <button
                type="button"
                onClick={() => setAdults((a) => Math.max(0, a - 1))}
                aria-label="Decrease adults"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#555555]/60 font-neptune text-xs text-[#272727] transition-colors hover:border-[#AA391C] hover:text-[#AA391C] sm:h-7 sm:w-7"
              >
                −
              </button>
            )}

            <span className="w-4 text-center font-neptune text-xs text-[#272727] sm:text-sm">
              {adults}
            </span>

            <button
              type="button"
              onClick={() => setAdults((a) => Math.min(12, a + 1))}
              aria-label="Increase adults"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#555555]/60 font-neptune text-xs text-[#272727] transition-colors hover:border-[#AA391C] hover:text-[#AA391C] sm:h-7 sm:w-7"
            >
              +
            </button>
          </div>
        </div>

        {/* Children Row */}
        <div className="flex items-center justify-between pt-3 2xl:pt-3.5">
          <div>
            <p className="font-moulin text-sm font-medium text-[#272727] 2xl:text-[15px]">
              Children
            </p>
            <p className="mt-0.5 font-neptune text-xs text-[#555555]/80">
              Ages 2–12
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {childrenCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  setChildrenCount((c) => Math.max(0, c - 1))
                }
                aria-label="Decrease children"
                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#555555]/60 font-neptune text-xs text-[#272727] transition-colors hover:border-[#AA391C] hover:text-[#AA391C] sm:h-7 sm:w-7"
              >
                −
              </button>
            )}

            <span className="w-4 text-center font-neptune text-xs text-[#272727] sm:text-sm">
              {childrenCount}
            </span>

            <button
              type="button"
              onClick={() =>
                setChildrenCount((c) => Math.min(10, c + 1))
              }
              aria-label="Increase children"
              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#555555]/60 font-neptune text-xs text-[#272727] transition-colors hover:border-[#AA391C] hover:text-[#AA391C] sm:h-7 sm:w-7"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  )}
</div>


            {/* ROOMS CUSTOM DROPDOWN */}
<div ref={roomsWrapperRef} className="relative">
  <button
    type="button"
    onClick={() => {
      setActiveCalendar(null);
      setGuestsOpen(false);
      setRoomsOpen((prev) => !prev);
    }}
    aria-expanded={roomsOpen}
    className="flex w-full items-center justify-between border-b border-[#AA391C] bg-transparent py-2.5 text-left font-neptune text-[16px] focus:border-[#AA391C] focus:outline-none"
  >
    <span
      className={
        selectedRoomLabel
          ? "text-[#272727]"
          : "text-[#555555]/80"
      }
    >
      {selectedRoomLabel || "Rooms"}
    </span>
    <Image
      src="/assets/booking/down-arrow.svg"
      alt=""
      aria-hidden="true"
      width={16}
      height={16}
      unoptimized
      className={`h-4 w-4 object-contain transition-transform duration-200 ${
        roomsOpen ? "rotate-180" : ""
      }`}
    />
  </button>

  {roomsOpen && (
    <div className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden bg-[#F8F1E7] py-1.5 shadow-lg">
      {ROOM_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => {
            setFormData((prev) => ({
              ...prev,
              rooms: option.value,
            }));
            setRoomsOpen(false);
          }}
          className={`block w-full px-4 py-2 text-left font-neptune text-sm transition-colors ${
            formData.rooms === option.value
              ? "bg-[#AA391C]/15 font-medium text-[#AA391C]"
              : "text-[#272727] hover:bg-[#AA391C]/10"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )}
</div>

                </div>

                {/* Message */}
                <div>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full mt-3 border border-[#AA391C] rounded-[4px] bg-transparent p-3.5 font-neptune text-[16px] text-[#555] placeholder:text-[#555555]/70 focus:border-[#AA391C] focus:outline-none"
                  />
                </div>

                {/* SUBMIT BUTTON SVG */}
                <div className="pt-2">
                  {/* Desktop Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label="Submit booking request"
                    className="hidden cursor-pointer items-center justify-center transition-opacity hover:opacity-80 disabled:opacity-50 md:inline-flex"
                  >
                    <Image
                      src={
                        statusMessage?.type === "success"
                          ? "/assets/booking/submitted.svg"
                          : "/assets/booking/submit.svg"
                      }
                      alt={
                        statusMessage?.type === "success"
                          ? "Submitted"
                          : "Submit"
                      }
                      width={180}
                      height={48}
                      unoptimized
                      className="h-auto w-auto object-contain"
                    />
                  </button>

                  {/* Mobile Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label="Submit booking request"
                    className="flex w-full cursor-pointer items-center justify-center transition-opacity hover:opacity-80 disabled:opacity-50 md:hidden"
                  >
                    <Image
                      src={
                        statusMessage?.type === "success"
                          ? "/assets/booking/submitted.svg"
                          : "/assets/booking/submit-mb.svg"
                      }
                      alt={
                        statusMessage?.type === "success"
                          ? "Submitted"
                          : "Submit"
                      }
                      width={377}
                      height={52}
                      unoptimized
                      className="h-auto w-full object-contain"
                    />
                  </button>

                  {statusMessage && (
                    <p
                      className={`mt-3 text-center font-neptune text-xs sm:text-sm md:text-left ${
                        statusMessage.type === "success"
                          ? "text-[#272727]"
                          : "text-[#AA391C]"
                      }`}
                    >
                      {statusMessage.text}
                    </p>
                  )}
                </div>
              </form>
            </div>

{/* RIGHT COLUMN: BOOKING REQUEST BOX (TRANSPARENT) */}
<div className="relative grid grid-cols-5 bg-transparent lg:col-span-5 xl:min-h-[400px] 2xl:min-h-[440px]">
  {/* Hidden below 1024px (1023px and below) | 5-col border on lg+ */}
  <div className="pointer-events-none absolute inset-0 z-0 hidden grid-cols-5 max-[1023]:hidden lg:grid">
    <img
      src="/assets/booking/box.svg"
      alt=""
      aria-hidden="true"
      className="col-span-5 h-full w-full object-cover"
    />
  </div>

  <div className="relative z-10 col-span-5 flex h-full flex-col justify-between px-0 py-6 lg:px-[32px] lg:py-[28px] xl:px-[56px] xl:py-[44px] 2xl:px-[64px] 2xl:py-[52px]">
    <div className="text-left">
      <h2 className="font-moulin text-[20px] font-medium text-[#555] xl:text-[22px] 2xl:text-[24px]">
        Booking Request
      </h2>

      <ul className="mt-2 list-none space-y-1 pl-0 font-neptune text-[12px] leading-[140%] text-[#555] xl:mt-3.5 xl:space-y-2 xl:text-[13px] 2xl:mt-4 2xl:text-[14px]">
        <li className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-[6px] h-[2.45px] w-[2.45px] shrink-0 rotate-45 bg-[#555] xl:mt-[7px]"
          />
          <span className="2xl:whitespace-nowrap">
            An extra bed can be accommodated upon request.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-[6px] h-[2.45px] w-[2.45px] shrink-0 rotate-45 bg-[#555] xl:mt-[7px]"
          />
          <span className="2xl:whitespace-nowrap">
            For booking from request updates, please check in advance.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-[6px] h-[2.45px] w-[2.45px] shrink-0 rotate-45 bg-[#555] xl:mt-[7px]"
          />
          <span className="2xl:whitespace-nowrap">
            We are open from April to October beginning of April.
          </span>
        </li>
      </ul>

      <h3 className="mt-5 font-moulin text-[16px] font-medium text-[#555] xl:mt-7 xl:text-[18px] 2xl:mt-8 2xl:text-[20px]">
        Your Stay Includes
      </h3>

      {/* Mobile: Left-aligned | Desktop: Left-aligned with Booking Request */}
      <div className="mt-3 grid grid-cols-5 gap-1 text-left xl:mt-5 xl:gap-2.5 2xl:gap-3.5">
        {stayIncludes.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-start gap-1 xl:gap-1.5"
          >
            <Image
              src={item.icon}
              alt={item.label}
              width={32}
              height={32}
              unoptimized
              className="h-9 w-9 object-contain sm:h-9 sm:w-9 xl:h-11 xl:w-11 2xl:h-13 2xl:w-13"
            />
            <span className="font-neptune text-[10px] leading-tight text-[#555555] xl:text-[11px] 2xl:text-[12px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>

    {/* VIEW TARIFFS: Left on mobile, Right on desktop */}
    <div className="mt-6 flex justify-start lg:justify-end xl:mt-10 2xl:mt-12">
      <button
        type="button"
        onClick={handleViewTariffs}
        className="cursor-pointer bg-transparent p-0 text-left font-moulin uppercase tracking-wider text-[#C13122] underline-offset-4 transition-opacity hover:opacity-70 lg:text-right"
      >
        <img
          src="/assets/booking/view-tarrifs.svg"
          alt="View Tarrifs"
        />
      </button>
    </div>
  </div>
</div>



          </div>
        </div>
      </section>



{/* MOBILE SEASON ORDER: Image Slider on Top -> Text Below */}
<div className="md:hidden">
  {/* MOBILE SEASON SLIDER */}
  <section className="w-full bg-[#F8F1E7] pt-0 pb-6">
    <div className="relative w-full overflow-hidden">
      <img
        key={mobileSeasonSlides[seasonIndex % mobileSeasonSlides.length]?.src}
        src={
          mobileSeasonSlides[seasonIndex % mobileSeasonSlides.length]?.src ||
          "/assets/booking/season-mb.jpg"
        }
        alt={
          mobileSeasonSlides[seasonIndex % mobileSeasonSlides.length]?.alt ||
          "Pick Your Season"
        }
        className="block h-auto w-full object-cover object-center"
      />
    </div>

    <div className="mt-6 flex w-full items-center justify-between px-7">
      <div className="flex items-center gap-2">
        {mobileSeasonSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to season slide ${index + 1}`}
            aria-current={
              seasonIndex % mobileSeasonSlides.length === index
                ? "step"
                : undefined
            }
            onClick={() => setSeasonIndex(index)}
            className="flex h-3 w-3 items-center justify-center"
          >
            <span
              className={`h-2 w-2 rotate-45 transition-all duration-300 ${
                seasonIndex % mobileSeasonSlides.length === index
                  ? "bg-[#AA391C]"
                  : "bg-[#D9D9D9]/70"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() =>
            setSeasonIndex((prev) =>
              prev === 0 ? mobileSeasonSlides.length - 1 : prev - 1
            )
          }
          aria-label="Previous season image"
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
          onClick={() =>
            setSeasonIndex((prev) =>
              prev === mobileSeasonSlides.length - 1 ? 0 : prev + 1
            )
          }
          aria-label="Next season image"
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

  {/* MOBILE PICK YOUR SEASON TEXT */}
  <section className="w-full bg-[#F8F1E7] px-7 pt-2 pb-10">
    <div className="grid w-full grid-cols-1 items-start gap-4">
      <h2 className="font-moulin text-[28px] font-medium leading-[120%] text-[#555555]">
        Pick Your Season
      </h2>

      <div className="w-full">
        <p className="w-full font-neptune text-[16px] leading-[150%] tracking-wide text-[#555555]">
          ChigDil is a cooperative sanctuary with just nine elegant homestays set amidst the grandeur, beauty and spirituality of the Trans-Himalayas. In a society characterized by growing polarization, the community rotation system offers visitors a way to experience how to engage with opposites and the nuances between them to drive constructive change.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={handleViewCalendar}
            className="bg-transparent p-0 font-neptune uppercase tracking-wider text-[#AA391C] underline-offset-4 transition-opacity hover:opacity-70"
          >
            <img src="/assets/booking/view-calendar.svg" alt="View Calender"
            // className="h-[18px] w-[80px] object-contain"
            />
          </button>
        </div>
      </div>
    </div>
  </section>
</div>

{/* DESKTOP PICK YOUR SEASON SECTION */}
<section className="hidden w-full bg-[#F8F1E7] md:block md:px-16 md:pt-20 md:pb-14 2xl:px-24 2xl:pt-24 2xl:pb-16 min-[1920px]:px-32">
  <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-12 2xl:gap-16 min-[1920px]:gap-20">
    <h2 className="font-moulin text-[28px] font-medium leading-[120%] text-[#555555] md:translate-x-8 md:text-[32px] md:leading-[150%] 2xl:text-[36px] min-[1920px]:translate-x-12 min-[1920px]:text-[40px]">
      Pick Your Season
    </h2>

    <div className="w-full">
      <p className="w-full font-neptune text-[16px] leading-[150%] tracking-wide text-[#555555] md:text-[16px] 2xl:text-[17px] min-[1920px]:text-lg">
        ChigDil is a cooperative sanctuary with just nine elegant homestays set amidst the grandeur, beauty and spirituality of the Trans-Himalayas. In a society characterized by growing polarization, the community rotation system offers visitors a way to experience how to engage with opposites and the nuances between them to drive constructive change.
      </p>

      <div className="mt-6">
        <button
          type="button"
          onClick={handleViewCalendar}
          className=" underline-offset-4 transition-opacity hover:opacity-70"
        >
          <img src="/assets/booking/view-calendar.svg"
           alt="" 
          // className="h-[18px] w-[80px] object-contain"
           />
        </button>
      </div>
    </div>
  </div>
</section>

{/* DESKTOP SEASON FULL-WIDTH IMAGE WITH ARROWS */}
<section className="relative hidden w-full overflow-hidden bg-[#F8F1E7] md:block">
  <img
    src={
      SEASON_IMAGES[seasonIndex % SEASON_IMAGES.length]?.src ||
      "/assets/booking/season.jpg"
    }
    alt={
      SEASON_IMAGES[seasonIndex % SEASON_IMAGES.length]?.alt ||
      "Pick Your Season"
    }
    className="h-full w-full object-cover object-center"
  />

  {/* Previous Arrow */}
  <button
    type="button"
    onClick={() =>
      setSeasonIndex((prev) =>
        prev === 0 ? SEASON_IMAGES.length - 1 : prev - 1
      )
    }
    aria-label="Previous season image"
    className="absolute left-8 top-1/2 z-10 -translate-y-1/2 transition-opacity hover:opacity-75 2xl:left-12"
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

  {/* Next Arrow */}
  <button
    type="button"
    onClick={() =>
      setSeasonIndex((prev) =>
        prev === SEASON_IMAGES.length - 1 ? 0 : prev + 1
      )
    }
    aria-label="Next season image"
    className="absolute right-8 top-1/2 z-10 -translate-y-1/2 transition-opacity hover:opacity-75 2xl:right-12"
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

{/* MOBILE ORDER: Map Image on Top -> To The Sun and Snow Text Below */}
      <div className="md:hidden">
        {/* 1. MOBILE SUN AND SNOW IMAGE (ON TOP) */}
        <section className="relative w-full overflow-hidden bg-[#F8F1E7] pt-2">
          <img
            src="/assets/booking/map-mb.jpg"
            alt="To The Sun and Snow"
            className="block h-auto w-full object-cover object-center"
          />
        </section>

        {/* 2. MOBILE TO THE SUN AND SNOW TEXT (BELOW IMAGE) */}
        <section className="w-full bg-[#F8F1E7] px-7 pt-6 pb-8 mt-10">
          <div className="grid w-full grid-cols-1 items-start gap-4">
            <h2 className="font-moulin text-[28px] font-medium leading-[120%] text-[#555]">
              To The Sun and Snow
            </h2>

            <div className="w-full">
              <div className="w-full space-y-1 font-neptune text-[15px] leading-[150%] tracking-wide text-[#555]">
                <p>
                  Fly into Leh Airport (IXU), Ladakh, the closest airport to Chigdil. From Leh, the property is approximately a 60-minute scenic drive away.
                </p>
                <p>– From Delhi ~ 1.5 hours by flight</p>
                <p>– From Chandigarh ~ 1 hour by flight</p>
                <p>– From Manali ~ 16 hours by road</p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleViewMaps}
                  className="underline-offset-4 transition-opacity hover:opacity-70"
                >
                  <img src="/assets/booking/view-map.svg" alt="View map" 
                  // className="h-[18px] w-[80px] object-contain"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile bottom divider line aligned with px-7 */}
          <div className="mt-20 h-[0.5px] w-full bg-[#AA391C] md:hidden" />
        </section>
      </div>

{/* DESKTOP TO THE SUN AND SNOW SECTION */}
<section className="hidden w-full bg-[#F8F1E7] md:block md:px-16 md:pt-20 md:pb-16 2xl:px-24 2xl:pt-24 2xl:pb-20 min-[1920px]:px-32">
  <div className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-12 2xl:gap-16 min-[1920px]:gap-20">
    <h2 className="font-moulin text-[28px] font-medium leading-[120%] text-[#555] md:translate-x-8 md:text-[32px] md:leading-[150%] 2xl:text-[36px] min-[1920px]:translate-x-12 min-[1920px]:text-[40px]">
      To The Sun and Snow
    </h2>

    <div className="w-full">
      <div className="w-full space-y-1 font-neptune text-[15px] leading-[150%] tracking-wide text-[#555] md:text-[14px] 2xl:text-[17px] min-[1920px]:text-lg">
        <p>
          Fly into Leh Airport (IXU), Ladakh, the closest airport to Chigdil. From Leh, the property is approximately a 60-minute scenic drive away.
        </p>
        <p>– From Delhi ~ 1.5 hours by flight</p>
        <p>– From Chandigarh ~ 1 hour by flight</p>
        <p>– From Manali ~ 16 hours by road</p>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={handleViewMaps}
          className="bg-transparent p-0 font-moulin text-xs uppercase tracking-wider text-[#AA391C] underline-offset-4 transition-opacity hover:opacity-70"
        >
          <img src="/assets/booking/view-map.svg" alt="View Map"
         className="h-[18px] w-[80px] object-contain"
          />
        </button>
      </div>
    </div>
  </div>
</section>

      {/* DESKTOP SUN AND SNOW FULL-WIDTH IMAGE */}
      <section className="relative hidden w-full overflow-hidden bg-[#F8F1E7] md:block">
        <img
          src="/assets/booking/map.jpg"
          alt="To The Sun and Snow"
          className="h-full w-full object-cover object-center"
        />
        {/* Mobile bottom divider line aligned with px-7 */}
          <div className="mt-20 h-[1px] w-full bg-[#AA391C] md:hidden" />
      </section>
    </main>
  );
}