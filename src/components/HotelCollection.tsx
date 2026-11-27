"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Star,
  Mountain,
  ArrowUpRight,
  Sparkles,
  UtensilsCrossed,
  BedDouble,
} from "lucide-react";
import {
  HOTELS,
  type Hotel,
  type PlanMode,
  type RegionKey,
} from "@/data/hotels";
import { ParallaxImage, RevealText } from "@/components/ParallaxPrimitives";
import { formatMoney, type CurrencyCode } from "@/lib/payment";

const REGIONS: RegionKey[] = [
  "Todos",
  "Caribe",
  "Morrosquillo",
  "Antioquia",
  "Eje Cafetero",
];

interface HotelCollectionProps {
  selectedRegion: RegionKey;
  onSelectRegion: (r: RegionKey) => void;
  planMode: PlanMode;
  onChangePlanMode: (mode: PlanMode) => void;
  currency: CurrencyCode;
  nights: number;
  guests: number;
  onInspectHotel: (hotel: Hotel) => void;
  onReserveHotel: (hotel: Hotel) => void;
}

export function HotelCollection({
  selectedRegion,
  onSelectRegion,
  planMode,
  onChangePlanMode,
  currency,
  nights,
  guests,
  onInspectHotel,
  onReserveHotel,
}: HotelCollectionProps) {
  const filtered =
    selectedRegion === "Todos"
      ? HOTELS
      : HOTELS.filter((h) => h.region === selectedRegion);

  return (
    <section id="coleccion" className="relative bg-canvas text-ink py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Region Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <RevealText className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-terracotta font-semibold mb-3">
              Portafolio Oficial D&apos;Tours Hoteles &amp; Turismo
            </p>
            <h2 className="font-display text-4xl sm:text-6xl leading-[1.02] text-obsidian">
              Te hospedamos en el{" "}
              <span className="italic text-emerald-deep font-normal">
                hotel de tus sueños.
              </span>
            </h2>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              Reserva en línea para{" "}
              <span className="font-semibold text-obsidian">
                {nights} {nights === 1 ? "noche" : "noches"} · {guests}{" "}
                {guests === 1 ? "viajero" : "viajeros"}
              </span>{" "}
              en modalidad Solo Alojamiento o Plan Todo Incluido con D&apos;Tours
              Pay.
            </p>
          </RevealText>

          {/* Animated Region Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const isActive = selectedRegion === region;
              return (
                <button
                  key={region}
                  onClick={() => onSelectRegion(region)}
                  className={`relative px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-canvas"
                      : "text-ink-muted hover:text-obsidian bg-canvas-soft border border-obsidian/10"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-region-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-emerald-deep -z-0"
                    />
                  )}
                  <span className="relative z-10">{region}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* D'Tours Signature Modality Toggle Bar */}
        <div className="mb-12 rounded-3xl bg-white border border-obsidian/10 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-emerald-deep font-semibold block">
              Modalidad de Reserva D&apos;Tours
            </span>
            <p className="text-sm text-ink-muted mt-0.5">
              {planMode === "solo_hotel"
                ? "Tarifa Solo Alojamiento: incluye hospedaje, desayuno y acceso total al hotel."
                : "Plan Todo Incluido D'Tours: suma alimentación completa, snacks, bebidas y tarjeta de asistencia al viajero."}
            </p>
          </div>
          <div className="inline-flex rounded-2xl bg-canvas p-1 border border-obsidian/10 shrink-0">
            <button
              type="button"
              onClick={() => onChangePlanMode("solo_hotel")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                planMode === "solo_hotel"
                  ? "bg-obsidian text-canvas shadow"
                  : "text-ink-muted hover:text-obsidian"
              }`}
            >
              <BedDouble className="w-3.5 h-3.5 text-gold" />
              Solo Hotel
            </button>
            <button
              type="button"
              onClick={() => onChangePlanMode("todo_incluido")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                planMode === "todo_incluido"
                  ? "bg-emerald-deep text-canvas shadow"
                  : "text-ink-muted hover:text-obsidian"
              }`}
            >
              <UtensilsCrossed className="w-3.5 h-3.5 text-gold" />
              Todo Incluido
            </button>
          </div>
        </div>

        {/* Parallax Hotel Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filtered.map((hotel, index) => {
            const baseRoom = hotel.rooms[0];
            const nightRate =
              baseRoom.pricePerNightCOP +
              (planMode === "todo_incluido"
                ? baseRoom.allInclusiveSupplementPerGuestNightCOP * guests
                : 0);

            return (
              <motion.article
                key={hotel.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-[1.75rem] bg-white border border-obsidian/8 overflow-hidden shadow-[0_14px_45px_rgba(10,24,34,0.06)] hover:shadow-[0_24px_65px_rgba(10,24,34,0.14)] transition-shadow duration-500 flex flex-col"
              >
                {/* Parallax Photo Frame */}
                <div
                  onClick={() => onInspectHotel(hotel)}
                  className="relative cursor-pointer"
                >
                  <ParallaxImage
                    src={hotel.heroImage}
                    alt={`${hotel.name} en ${hotel.city}`}
                    speed={10}
                    scaleRange={[1.14, 1.04]}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian/82 backdrop-blur-md text-canvas px-3 py-1.5 text-[10px] uppercase tracking-[0.16em]">
                      <Sparkles className="w-3 h-3 text-gold" />
                      {hotel.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/92 backdrop-blur-md text-obsidian px-2.5 py-1 text-xs font-semibold shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                      {hotel.rating.toFixed(2)}
                    </span>
                  </div>

                  {/* Bottom subtle location scrim */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-obsidian/85 via-obsidian/30 to-transparent p-4 pt-10 z-10 flex items-end justify-between text-canvas">
                    <div className="flex items-center gap-1.5 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>
                        {hotel.city}, {hotel.department}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-canvas/85">
                      <Mountain className="w-3 h-3 text-gold" />
                      {hotel.altitude}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                        {hotel.region} · {hotel.climate}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          planMode === "todo_incluido"
                            ? "bg-emerald-deep/10 text-emerald-deep"
                            : "bg-canvas text-ink-muted"
                        }`}
                      >
                        {planMode === "todo_incluido"
                          ? "Todo Incluido"
                          : "Solo Hotel"}
                      </span>
                    </div>
                    <h3
                      onClick={() => onInspectHotel(hotel)}
                      className="font-display text-2xl sm:text-[1.72rem] leading-tight text-obsidian mt-1.5 group-hover:text-emerald-deep transition-colors cursor-pointer"
                    >
                      {hotel.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-2">
                      {hotel.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {hotel.amenities.slice(0, 3).map((amenity) => (
                        <span
                          key={amenity}
                          className="rounded-full bg-canvas px-2.5 py-1 text-[11px] text-ink-muted border border-obsidian/6"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price + Actions */}
                  <div className="pt-4 border-t border-obsidian/8 flex items-end justify-between gap-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                        {planMode === "todo_incluido"
                          ? `Plan Full (${guests} pers.) / noche`
                          : "Solo hotel / noche"}
                      </span>
                      <span className="font-mono text-lg font-semibold text-obsidian">
                        {formatMoney(nightRate, currency)}
                      </span>
                      <span className="block text-[11px] text-ink-muted">
                        Estancia {nights}n:{" "}
                        {formatMoney(nightRate * nights, currency)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onInspectHotel(hotel)}
                        className="rounded-full border border-obsidian/15 hover:border-obsidian px-3.5 py-2.5 text-xs font-medium text-obsidian transition-colors cursor-pointer"
                      >
                        Detalles
                      </button>
                      <button
                        onClick={() => onReserveHotel(hotel)}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-deep hover:bg-emerald-soft text-canvas px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer"
                      >
                        Reservar
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
