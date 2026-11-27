"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  HOTELS,
  type Hotel,
  type PlanMode,
  type RegionKey,
  type RoomCategory,
} from "@/data/hotels";
import { calculateNights, type CurrencyCode } from "@/lib/payment";
import { ScrollProgressBar } from "@/components/ParallaxPrimitives";
import { Navbar } from "@/components/Navbar";
import { HeroParallax } from "@/components/HeroParallax";
import { RegionsScrollytelling } from "@/components/RegionsScrollytelling";
import { HotelCollection } from "@/components/HotelCollection";
import { SensoryParallaxGallery } from "@/components/SensoryParallaxGallery";
import { HotelDetailModal } from "@/components/HotelDetailModal";
import {
  PaymentGatewayModal,
  type CompletedBooking,
} from "@/components/PaymentGatewayModal";
import { BookingsDrawer } from "@/components/BookingsDrawer";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

const STORAGE_KEY = "dtours_hoteles_demo_bookings_v1";
const EMPTY_BOOKINGS: CompletedBooking[] = [];

const bookingListeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: CompletedBooking[] = EMPTY_BOOKINGS;

function subscribeBookings(callback: () => void) {
  bookingListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    bookingListeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getBookingsSnapshot(): CompletedBooking[] {
  if (typeof window === "undefined") return EMPTY_BOOKINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as CompletedBooking[]) : EMPTY_BOOKINGS;
    return cachedParsed;
  } catch {
    return EMPTY_BOOKINGS;
  }
}

function getServerBookingsSnapshot(): CompletedBooking[] {
  return EMPTY_BOOKINGS;
}

function writeBookingsStore(next: CompletedBooking[]) {
  try {
    const raw = JSON.stringify(next);
    localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedParsed = next;
  } catch {
    cachedParsed = next;
  }
  bookingListeners.forEach((l) => l());
}

export function TravesiaApp() {
  const [currency, setCurrency] = useState<CurrencyCode>("COP");
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>("Todos");
  const [planMode, setPlanMode] = useState<PlanMode>("todo_incluido");

  const [checkIn, setCheckIn] = useState("2026-12-12");
  const [checkOut, setCheckOut] = useState("2026-12-15");
  const [guests, setGuests] = useState(2);

  const [inspectedHotel, setInspectedHotel] = useState<Hotel | null>(null);
  const [checkoutTarget, setCheckoutTarget] = useState<{
    hotel: Hotel;
    room: RoomCategory;
    sessionId: number;
  } | null>(null);
  const [bookingsOpen, setBookingsOpen] = useState(false);

  const bookings = useSyncExternalStore(
    subscribeBookings,
    getBookingsSnapshot,
    getServerBookingsSnapshot
  );

  const nights = calculateNights(checkIn, checkOut);

  const handleOpenHotelById = (hotelId: string) => {
    const found = HOTELS.find((h) => h.id === hotelId);
    if (found) setInspectedHotel(found);
  };

  const handleQuickReserveHotelById = (hotelId: string) => {
    const found = HOTELS.find((h) => h.id === hotelId) ?? HOTELS[0];
    setCheckoutTarget({
      hotel: found,
      room: found.rooms[0],
      sessionId: Date.now(),
    });
  };

  const handleReserveHotel = (hotel: Hotel, room?: RoomCategory) => {
    setInspectedHotel(null);
    setCheckoutTarget({
      hotel,
      room: room ?? hotel.rooms[0],
      sessionId: Date.now(),
    });
  };

  const handleBookingCompleted = (booking: CompletedBooking) => {
    writeBookingsStore([booking, ...bookings]);
  };

  const handleClearBookings = () => {
    writeBookingsStore([]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />

      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        bookingsCount={bookings.length}
        onOpenBookings={() => setBookingsOpen(true)}
        onQuickReserve={() => handleReserveHotel(HOTELS[0])}
      />

      <main className="flex-1">
        <HeroParallax
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          planMode={planMode}
          onChangePlanMode={setPlanMode}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          onChangeCheckIn={(val) => {
            setCheckIn(val);
            if (val >= checkOut) {
              const nextDay = new Date(`${val}T12:00:00`);
              nextDay.setDate(nextDay.getDate() + 2);
              setCheckOut(nextDay.toISOString().split("T")[0]);
            }
          }}
          onChangeCheckOut={setCheckOut}
          onChangeGuests={setGuests}
          onQuickReserveHotel={handleQuickReserveHotelById}
        />

        <RegionsScrollytelling onSelectHotelById={handleOpenHotelById} />

        <HotelCollection
          selectedRegion={selectedRegion}
          onSelectRegion={setSelectedRegion}
          planMode={planMode}
          onChangePlanMode={setPlanMode}
          currency={currency}
          nights={nights}
          guests={guests}
          onInspectHotel={(h) => setInspectedHotel(h)}
          onReserveHotel={(h) => handleReserveHotel(h)}
        />

        <SensoryParallaxGallery
          onOpenGatewayDemo={() => handleReserveHotel(HOTELS[0])}
        />
      </main>

      <Footer onSelectHotelById={handleOpenHotelById} />

      <HotelDetailModal
        key={inspectedHotel?.id ?? "detail-closed"}
        hotel={inspectedHotel}
        currency={currency}
        nights={nights}
        guests={guests}
        planMode={planMode}
        onChangePlanMode={setPlanMode}
        onClose={() => setInspectedHotel(null)}
        onProceedToCheckout={(hotel, room) => handleReserveHotel(hotel, room)}
      />

      <PaymentGatewayModal
        key={checkoutTarget?.sessionId ?? "checkout-closed"}
        isOpen={Boolean(checkoutTarget)}
        initialHotel={checkoutTarget?.hotel ?? HOTELS[0]}
        initialRoom={checkoutTarget?.room ?? HOTELS[0].rooms[0]}
        initialPlanMode={planMode}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        currency={currency}
        onClose={() => setCheckoutTarget(null)}
        onBookingCompleted={handleBookingCompleted}
      />

      <BookingsDrawer
        isOpen={bookingsOpen}
        bookings={bookings}
        currency={currency}
        onClose={() => setBookingsOpen(false)}
        onClearAll={handleClearBookings}
      />

      <WhatsAppFloatingButton
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
        planMode={planMode}
      />
    </div>
  );
}
