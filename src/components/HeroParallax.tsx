"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  MapPin,
  Calendar,
  Users,
  ArrowDown,
  Search,
  Sparkles,
  Play,
  Pause,
  ShieldCheck,
} from "lucide-react";
import {
  DTOURS_BRAND,
  HOTELS,
  type PlanMode,
  type RegionKey,
} from "@/data/hotels";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const HERO_SCENES = [
  {
    id: "playa-caribe",
    shortLabel: "Playa Caribe",
    title: "Playas del Caribe Colombiano",
    region: "San Andrés & Caribe · D'Tours",
    coords: "12°35′57″N · 81°41′26″O",
    altitude: "2 m",
    image: "/media/hero-caribe-beach.jpg",
  },
  {
    id: "tayrona",
    shortLabel: "Tayrona",
    title: "Santa Marta & Parque Tayrona",
    region: "Magdalena · Costa Caribe D'Tours",
    coords: "11°18′29″N · 74°01′12″O",
    altitude: "18 m",
    image: "/media/tayrona-beach.jpg",
  },
  {
    id: "morrosquillo",
    shortLabel: "Isla Palma",
    title: "Coveñas & Isla Palma",
    region: "Sucre · Golfo de Morrosquillo",
    coords: "09°44′18″N · 75°45′02″O",
    altitude: "3 m",
    image: "/media/resort-beach-pool.jpg",
  },
  {
    id: "cocora",
    shortLabel: "Eje Cafetero",
    title: "Valle del Cocora",
    region: "Quindío · Paisaje Cultural Cafetero",
    coords: "04°38′17″N · 75°29′14″O",
    altitude: "2.180 m",
    image: "/media/cocora-valley.jpg",
  },
];

interface HeroParallaxProps {
  selectedRegion: RegionKey;
  onSelectRegion: (region: RegionKey) => void;
  planMode: PlanMode;
  onChangePlanMode: (mode: PlanMode) => void;
  checkIn: string;
  checkOut: string;
  guests: number;
  onChangeCheckIn: (date: string) => void;
  onChangeCheckOut: (date: string) => void;
  onChangeGuests: (guests: number) => void;
  onQuickReserveHotel: (hotelId: string) => void;
}

export function HeroParallax({
  selectedRegion,
  onSelectRegion,
  planMode,
  onChangePlanMode,
  checkIn,
  checkOut,
  guests,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeGuests,
  onQuickReserveHotel,
}: HeroParallaxProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [showAmbientMist, setShowAmbientMist] = useState(true);
  const [selectedHotelId, setSelectedHotelId] = useState<string>("all");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  });

  const bgY = useTransform(
    smooth,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "28%"]
  );
  const bgScale = useTransform(
    smooth,
    [0, 1],
    prefersReduced ? [1, 1] : [1.0, 1.12]
  );
  const midY = useTransform(
    smooth,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "14%"]
  );
  const contentY = useTransform(
    smooth,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "-18%"]
  );
  const contentOpacity = useTransform(smooth, [0, 0.72], [1, 0]);
  const badgeY = useTransform(smooth, [0, 1], prefersReduced ? [0, 0] : [0, -70]);

  const activeScene = HERO_SCENES[sceneIndex];

  const handleSearchAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedHotelId !== "all") {
      onQuickReserveHotel(selectedHotelId);
      return;
    }
    scrollTo("#coleccion");
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[104vh] w-full overflow-hidden bg-obsidian text-canvas flex flex-col justify-between pt-28 pb-10 sm:pb-14"
    >
      {/* LAYER 0: Deep Parallax HD Beach Backdrop + Slow Continuous Ken Burns Zoom */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div
              key={`${activeScene.id}-${showAmbientMist ? "zoom" : "still"}`}
              initial={{ scale: 1.0, x: "0%" }}
              animate={
                showAmbientMist && !prefersReduced
                  ? {
                      scale: [1.0, 1.14, 1.0],
                      x: ["0%", "-1.4%", "0%"],
                    }
                  : { scale: 1.02, x: "0%" }
              }
              transition={
                showAmbientMist && !prefersReduced
                  ? {
                      duration: 24,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.8 }
              }
              className="relative w-full h-full will-change-transform"
            >
              <Image
                src={activeScene.image}
                alt={`${activeScene.title} — D'Tours Hoteles & Turismo`}
                fill
                priority
                quality={92}
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* LAYER 1: Animated Royal Blue & Golden Sunlight Parallax Veil */}
      {showAmbientMist && !prefersReduced && (
        <motion.div
          style={{ y: midY }}
          className="absolute inset-0 z-[1] pointer-events-none overflow-hidden will-change-transform"
        >
          <motion.div
            animate={{ x: ["-6%", "6%", "-6%"], opacity: [0.24, 0.4, 0.24] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-x-24 -top-12 h-[65%] bg-[radial-gradient(ellipse_at_30%_40%,rgba(0,136,238,0.34),transparent_62%),radial-gradient(ellipse_at_75%_25%,rgba(244,184,41,0.28),transparent_58%)] blur-3xl"
          />
          <motion.div
            animate={{ x: ["5%", "-7%", "5%"], opacity: [0.18, 0.34, 0.18] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-x-24 bottom-0 h-[55%] bg-[radial-gradient(ellipse_at_60%_70%,rgba(0,71,204,0.44),transparent_62%),radial-gradient(ellipse_at_20%_80%,rgba(0,153,255,0.24),transparent_65%)] blur-3xl"
          />
        </motion.div>
      )}

      {/* Editorial Contrast Scrims */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-obsidian/75 via-obsidian/38 to-obsidian/94 pointer-events-none" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-obsidian/72 via-obsidian/20 to-obsidian/45 pointer-events-none" />
      <div className="absolute inset-0 z-[2] film-grain opacity-35 pointer-events-none" />

      {/* LAYER 2: Top Floating Telemetry + Destination Switcher */}
      <motion.div
        style={{ y: badgeY }}
        className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 pt-4"
      >
        <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-obsidian/55 backdrop-blur-md px-4 py-2 text-[11px] tracking-[0.16em] uppercase text-canvas/90">
          <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
          <span>{activeScene.region}</span>
          <span className="hidden sm:inline text-white/30">·</span>
          <span className="hidden sm:inline font-mono text-gold/95">
            RNT {DTOURS_BRAND.rntCodes.join(" · ")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-obsidian/55 backdrop-blur-md p-1">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => setSceneIndex(idx)}
                className={`px-3 py-1 rounded-full text-[11px] transition-all cursor-pointer ${
                  sceneIndex === idx
                    ? "bg-canvas text-obsidian font-semibold"
                    : "text-canvas/75 hover:text-canvas"
                }`}
              >
                {scene.shortLabel}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowAmbientMist((v) => !v)}
            title={showAmbientMist ? "Pausar zoom y atmósfera" : "Activar zoom y atmósfera"}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/55 backdrop-blur-md px-3 py-2 text-[11px] text-canvas/85 hover:text-gold transition-colors cursor-pointer"
          >
            {showAmbientMist ? (
              <Pause className="w-3 h-3 text-gold" />
            ) : (
              <Play className="w-3 h-3 text-gold" />
            )}
            <span className="hidden md:inline">Zoom HD</span>
          </button>
        </div>
      </motion.div>

      {/* LAYER 3: Editorial Hero Typography */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto py-10 sm:py-14"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-gold mb-5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            D&apos;Tours Hoteles &amp; Turismo · {DTOURS_BRAND.motto}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.95] text-canvas font-medium tracking-tight"
          >
            Conectamos tus sueños con el{" "}
            <span className="italic text-gold-metallic font-semibold">
              destino ideal.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35 }}
            className="mt-6 text-base sm:text-lg text-canvas/88 max-w-2xl leading-relaxed font-light"
          >
            <strong className="font-semibold text-canvas">
              Te hospedamos en el hotel de tus sueños.
            </strong>{" "}
            Desde Medellín hacia los mejores hoteles de Cartagena, Santa Marta,
            Coveñas e Isla Palma, Guatapé, Occidente Antioqueño y el Eje
            Cafetero — en modalidad{" "}
            <span className="text-gold font-medium">Solo Alojamiento</span> o{" "}
            <span className="text-gold font-medium">Plan Todo Incluido</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.48 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <button
              onClick={() => scrollTo("#coleccion")}
              className="rounded-full bg-gradient-to-r from-[#ffd86b] via-[#f4b829] to-[#e09b14] hover:brightness-105 text-obsidian font-bold text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all shadow-xl shadow-gold/25 cursor-pointer"
            >
              Ver hoteles y planes
            </button>
            <button
              onClick={() => scrollTo("#destinos")}
              className="rounded-full border border-sky-300/35 bg-[#0047cc]/35 hover:bg-[#0047cc]/55 backdrop-blur-md text-canvas text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all cursor-pointer"
            >
              Explorar destinos D&apos;Tours
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* LAYER 4: Floating Glass Quick-Booking Bar with Plan Mode Switcher */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 space-y-3"
      >
        {/* Plan Mode Pills above search bar */}
        <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-obsidian/70 backdrop-blur-xl p-1">
          {[
            { id: "solo_hotel" as const, label: "Solo Alojamiento (Solo Hotel)" },
            { id: "todo_incluido" as const, label: "Plan Excursión Todo Incluido" },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChangePlanMode(mode.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                planMode === mode.id
                  ? "bg-gold text-obsidian font-semibold"
                  : "text-canvas/80 hover:text-canvas"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSearchAction}
          className="rounded-3xl border border-white/15 bg-obsidian/78 backdrop-blur-2xl p-3 sm:p-4 shadow-2xl shadow-black/45 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center"
        >
          {/* Destination / Hotel selector */}
          <div className="lg:col-span-4 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3">
            <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold mb-1">
              <MapPin className="w-3 h-3" />
              Destino o Hotel D&apos;Tours
            </label>
            <select
              value={selectedHotelId}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedHotelId(val);
                if (val === "all") {
                  onSelectRegion("Todos");
                } else {
                  const found = HOTELS.find((h) => h.id === val);
                  if (found) onSelectRegion(found.region);
                }
              }}
              className="w-full bg-transparent text-sm text-canvas font-medium focus:outline-none cursor-pointer [&>option]:bg-obsidian [&>option]:text-canvas"
            >
              <option value="all">
                Toda Colombia ({selectedRegion === "Todos" ? "6 hoteles aliados" : selectedRegion})
              </option>
              {HOTELS.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.city} — {hotel.name}
                </option>
              ))}
            </select>
          </div>

          {/* Check-in */}
          <div className="lg:col-span-2 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3">
            <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold mb-1">
              <Calendar className="w-3 h-3" />
              Llegada
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => onChangeCheckIn(e.target.value)}
              className="w-full bg-transparent text-sm text-canvas font-mono focus:outline-none [color-scheme:dark]"
            />
          </div>

          {/* Check-out */}
          <div className="lg:col-span-2 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3">
            <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold mb-1">
              <Calendar className="w-3 h-3" />
              Salida
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => onChangeCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm text-canvas font-mono focus:outline-none [color-scheme:dark]"
            />
          </div>

          {/* Guests */}
          <div className="lg:col-span-2 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3">
            <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold mb-1">
              <Users className="w-3 h-3" />
              Viajeros
            </label>
            <select
              value={guests}
              onChange={(e) => onChangeGuests(Number(e.target.value))}
              className="w-full bg-transparent text-sm text-canvas font-medium focus:outline-none cursor-pointer [&>option]:bg-obsidian [&>option]:text-canvas"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Viajero" : "Viajeros"}
                </option>
              ))}
            </select>
          </div>

          {/* Action button */}
          <div className="sm:col-span-2 lg:col-span-2">
            <button
              type="submit"
              className="w-full h-full min-h-[60px] rounded-2xl bg-dtours-ribbon hover:brightness-110 text-white font-semibold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0047cc]/35 border border-gold/30 cursor-pointer"
            >
              <Search className="w-4 h-4 text-gold" />
              {selectedHotelId !== "all" ? "Cotizar" : "Buscar"}
            </button>
          </div>
        </form>

        {/* Scroll cue */}
        <div className="pt-2 flex items-center justify-between text-[11px] text-canvas/65">
          <span className="font-mono">
            {DTOURS_BRAND.headquarters.toUpperCase()} · {activeScene.title.toUpperCase()} ({activeScene.altitude})
          </span>
          <button
            onClick={() => scrollTo("#destinos")}
            className="inline-flex items-center gap-2 hover:text-gold transition-colors cursor-pointer"
          >
            <span className="uppercase tracking-[0.24em] hidden sm:inline">
              Desliza y descubre Colombia
            </span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-gold" />
            </motion.span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
