"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Star,
  Mountain,
  Thermometer,
  Check,
  Maximize2,
  Users,
  BedDouble,
  ArrowRight,
  Compass,
  UtensilsCrossed,
} from "lucide-react";
import type { Hotel, PlanMode, RoomCategory } from "@/data/hotels";
import { formatMoney, type CurrencyCode } from "@/lib/payment";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface HotelDetailModalProps {
  hotel: Hotel | null;
  currency: CurrencyCode;
  nights: number;
  guests: number;
  planMode: PlanMode;
  onChangePlanMode: (mode: PlanMode) => void;
  onClose: () => void;
  onProceedToCheckout: (hotel: Hotel, room: RoomCategory) => void;
}

export function HotelDetailModal({
  hotel,
  currency,
  nights,
  guests,
  planMode,
  onChangePlanMode,
  onClose,
  onProceedToCheckout,
}: HotelDetailModalProps) {
  const { pause, resume } = useSmoothScroll();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    () => hotel?.rooms[0]?.id ?? ""
  );

  useEffect(() => {
    if (hotel) {
      pause();
    } else {
      resume();
    }
    return () => resume();
  }, [hotel, pause, resume]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const selectedRoom =
    hotel?.rooms.find((r) => r.id === selectedRoomId) ?? hotel?.rooms[0];

  const getRoomNightlyRate = (room: RoomCategory) =>
    room.pricePerNightCOP +
    (planMode === "todo_incluido"
      ? room.allInclusiveSupplementPerGuestNightCOP * guests
      : 0);

  return (
    <AnimatePresence>
      {hotel && selectedRoom && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-obsidian/82 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-canvas text-ink shadow-2xl border border-white/20"
            data-lenis-prevent
          >
            <button
              onClick={onClose}
              aria-label="Cerrar detalles del hotel"
              className="fixed sm:sticky top-4 right-4 ml-auto mr-4 z-30 w-10 h-10 rounded-full bg-obsidian/85 hover:bg-obsidian text-canvas flex items-center justify-center shadow-lg cursor-pointer float-right mt-4"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Gallery Banner */}
            <div className="relative h-72 sm:h-[420px] w-full bg-obsidian">
              <Image
                src={hotel.gallery[activeImageIdx] || hotel.heroImage}
                alt={hotel.name}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-canvas flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gold mb-2">
                    <span className="uppercase tracking-[0.22em]">
                      D&apos;Tours · {hotel.region}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {hotel.city}, {hotel.department}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-5xl leading-none">
                    {hotel.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {hotel.gallery.map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative w-14 h-11 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === activeImageIdx
                          ? "border-gold scale-105"
                          : "border-white/30 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Vista ${idx + 1}`}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-9 space-y-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl bg-white border border-obsidian/8 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                    Calificación
                  </div>
                  <p className="font-mono text-sm font-semibold mt-1">
                    {hotel.rating.toFixed(2)} ({hotel.reviews} viajeros)
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-obsidian/8 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    <Mountain className="w-3.5 h-3.5 text-emerald-deep" />
                    Altitud
                  </div>
                  <p className="font-mono text-sm font-semibold mt-1">
                    {hotel.altitude}
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-obsidian/8 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    <Thermometer className="w-3.5 h-3.5 text-terracotta" />
                    Clima
                  </div>
                  <p className="text-sm font-semibold mt-1">{hotel.climate}</p>
                </div>
                <div className="rounded-2xl bg-white border border-obsidian/8 p-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    <Compass className="w-3.5 h-3.5 text-gold" />
                    Coordenadas
                  </div>
                  <p className="font-mono text-xs font-semibold mt-1">
                    {hotel.coordinates}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="font-display text-2xl text-obsidian">
                    Experiencia recomendada por D&apos;Tours
                  </h4>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {hotel.description}
                  </p>
                  <div className="rounded-2xl bg-emerald-deep/6 border border-emerald-deep/15 p-4 text-sm text-emerald-deep">
                    <span className="font-semibold block text-xs uppercase tracking-[0.18em] mb-1">
                      Instalaciones &amp; Estilo
                    </span>
                    {hotel.architecturalNote}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h4 className="font-display text-2xl text-obsidian mb-3">
                    Beneficios incluidos
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {hotel.amenities.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-ink-muted"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-deep/10 text-emerald-deep flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Plan Mode Switcher + Room Categories */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h4 className="font-display text-2xl sm:text-3xl text-obsidian">
                    Elige tu modalidad y habitación
                  </h4>
                  <div className="inline-flex rounded-2xl bg-white p-1 border border-obsidian/12">
                    <button
                      type="button"
                      onClick={() => onChangePlanMode("solo_hotel")}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        planMode === "solo_hotel"
                          ? "bg-obsidian text-canvas"
                          : "text-ink-muted"
                      }`}
                    >
                      <BedDouble className="w-3.5 h-3.5 text-gold" />
                      Solo Hotel
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangePlanMode("todo_incluido")}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                        planMode === "todo_incluido"
                          ? "bg-emerald-deep text-canvas"
                          : "text-ink-muted"
                      }`}
                    >
                      <UtensilsCrossed className="w-3.5 h-3.5 text-gold" />
                      Todo Incluido
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {hotel.rooms.map((room) => {
                    const active = room.id === selectedRoom.id;
                    const nightly = getRoomNightlyRate(room);
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`text-left rounded-2xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                          active
                            ? "border-emerald-deep bg-white shadow-lg shadow-emerald-deep/10"
                            : "border-obsidian/10 bg-white/60 hover:border-obsidian/30"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-xl font-semibold text-obsidian leading-snug">
                              {room.name}
                            </span>
                            {active && (
                              <span className="w-5 h-5 rounded-full bg-emerald-deep text-white flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-terracotta font-medium">
                            {room.highlight}
                          </p>
                          <div className="pt-2 space-y-1 text-xs text-ink-muted">
                            <div className="flex items-center gap-1.5">
                              <Maximize2 className="w-3.5 h-3.5" />
                              {room.sizeM2} m²
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Users className="w-3.5 h-3.5" />
                              Hasta {room.maxGuests} viajeros
                            </div>
                            <div className="flex items-center gap-1.5">
                              <BedDouble className="w-3.5 h-3.5" />
                              {room.bedConfig}
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-obsidian/8">
                          <span className="font-mono text-base font-semibold text-obsidian">
                            {formatMoney(nightly, currency)}
                          </span>
                          <span className="text-[11px] text-ink-muted block">
                            {planMode === "todo_incluido"
                              ? `Todo Incluido (${guests} pers.) · ${nights}n: `
                              : `Solo hotel / noche · ${nights}n: `}
                            {formatMoney(nightly * nights, currency)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sticky Bottom Checkout Action Bar */}
              <div className="rounded-3xl bg-obsidian text-canvas p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-gold block">
                    {planMode === "todo_incluido"
                      ? "Plan Todo Incluido D'Tours"
                      : "Modalidad Solo Hotel"}{" "}
                    · {nights} {nights === 1 ? "noche" : "noches"}
                  </span>
                  <p className="font-display text-2xl">{selectedRoom.name}</p>
                  <p className="font-mono text-sm text-canvas/80">
                    Subtotal estancia:{" "}
                    <span className="text-gold font-semibold">
                      {formatMoney(
                        getRoomNightlyRate(selectedRoom) * nights,
                        currency
                      )}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() => onProceedToCheckout(hotel, selectedRoom)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#e9b859] text-obsidian font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all cursor-pointer"
                >
                  Continuar a D&apos;Tours Pay
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
