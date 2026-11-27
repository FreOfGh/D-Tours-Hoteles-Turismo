"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Compass, Mountain, Thermometer } from "lucide-react";
import { REGION_CHAPTERS, type RegionChapter } from "@/data/hotels";
import { ParallaxImage, ParallaxLayer } from "@/components/ParallaxPrimitives";

interface RegionsScrollytellingProps {
  onSelectHotelById: (hotelId: string) => void;
}

function ChapterVisualBlock({
  chapter,
  onActivate,
  onSelectHotelById,
}: {
  chapter: RegionChapter;
  onActivate: () => void;
  onSelectHotelById: (hotelId: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.45 });

  React.useEffect(() => {
    if (isInView) onActivate();
  }, [isInView, onActivate]);

  return (
    <div ref={ref} className="relative py-10 lg:py-20 first:pt-0 last:pb-6">
      {/* Mobile chapter header */}
      <div className="lg:hidden mb-6 space-y-2">
        <span className="font-mono text-xs text-gold tracking-[0.25em]">
          {chapter.index} / 04 · {chapter.region.toUpperCase()}
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-canvas">
          {chapter.title}
        </h3>
        <p className="text-sm text-canvas/70 leading-relaxed">{chapter.story}</p>
      </div>

      {/* Main parallax photographic frame */}
      <div className="relative">
        <ParallaxImage
          src={chapter.image}
          alt={chapter.title}
          speed={14}
          scaleRange={[1.18, 1.04]}
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="aspect-[16/11] sm:aspect-[16/10] w-full rounded-[2rem] border border-white/10 shadow-2xl shadow-black/50"
        />

        {/* Counter-scrolling floating inset card */}
        <ParallaxLayer
          offsetY={[48, -48]}
          className="hidden sm:block absolute -bottom-10 -left-8 lg:-left-12 w-56 md:w-64 z-20"
        >
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-obsidian-elevated/95 backdrop-blur-xl shadow-2xl shadow-black/60 p-2">
            <ParallaxImage
              src={chapter.accentImage}
              alt={chapter.accentCaption}
              speed={8}
              scaleRange={[1.12, 1.02]}
              sizes="260px"
              className="aspect-[4/3] w-full rounded-xl"
            />
            <div className="px-2.5 py-2.5">
              <p className="text-[11px] leading-snug text-canvas/85">
                {chapter.accentCaption}
              </p>
            </div>
          </div>
        </ParallaxLayer>

        {/* Floating top-right coordinates pill */}
        <ParallaxLayer
          offsetY={[-20, 28]}
          className="absolute top-5 right-5 z-20"
        >
          <div className="rounded-full bg-obsidian/75 backdrop-blur-md border border-white/15 px-4 py-2 text-[11px] font-mono text-gold">
            {chapter.coordinates}
          </div>
        </ParallaxLayer>
      </div>

      {/* Chapter hotel callout bar */}
      <div className="mt-8 sm:mt-14 sm:pl-48 lg:pl-56 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div>
          <span className="block text-[10px] uppercase tracking-[0.24em] text-gold">
            Hotel recomendado D&apos;Tours
          </span>
          <span className="font-display text-2xl text-canvas">
            {chapter.signatureHotelName}
          </span>
        </div>
        <button
          onClick={() => onSelectHotelById(chapter.signatureHotelId)}
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 hover:bg-gold hover:text-obsidian text-gold px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer"
        >
          Ver hotel y plan
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function RegionsScrollytelling({
  onSelectHotelById,
}: RegionsScrollytellingProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = REGION_CHAPTERS[activeIndex];

  return (
    <section
      id="destinos"
      className="relative bg-obsidian text-canvas py-24 sm:py-32 overflow-x-clip"
    >
      {/* Royal Cobalt & Sky Azure atmospheric radial glow matching the D'Tours globe */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(0,71,204,0.42),transparent_58%),radial-gradient(ellipse_at_bottom_right,rgba(0,136,238,0.22),transparent_55%),radial-gradient(ellipse_at_center,rgba(244,184,41,0.06),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl mb-14 lg:mb-20">
          <p className="text-xs uppercase tracking-[0.32em] text-gold mb-4">
            Rutas Emblemáticas D&apos;Tours · Recorrido Parallax
          </p>
          <h2 className="font-display text-4xl sm:text-6xl leading-[1.02] text-canvas">
            De Medellín al Caribe y el Eje Cafetero:{" "}
            <span className="italic text-gold font-normal">
              la magia de viajar por Colombia.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT STICKY NARRATIVE COLUMN */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="flex items-center gap-3">
              {REGION_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.id}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex items-center gap-2 cursor-pointer"
                >
                  <span
                    className={`font-mono text-xs transition-colors ${
                      idx === activeIndex ? "text-gold" : "text-white/35"
                    }`}
                  >
                    {chap.index}
                  </span>
                  <span
                    className={`h-[2px] transition-all duration-500 ${
                      idx === activeIndex
                        ? "w-12 bg-gold"
                        : "w-5 bg-white/20 group-hover:bg-white/40"
                    }`}
                  />
                </button>
              ))}
            </div>

            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-terracotta font-semibold">
                  Destino D&apos;Tours · {activeChapter.region}
                </p>
                <h3 className="font-display text-5xl leading-[1.02] mt-2 text-canvas">
                  {activeChapter.title}
                </h3>
                <p className="text-sm text-gold/85 mt-2 font-light">
                  {activeChapter.subtitle}
                </p>
              </div>

              <p className="text-base text-canvas/75 leading-relaxed">
                {activeChapter.story}
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <Mountain className="w-4 h-4 text-gold mb-2" />
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Altitud
                  </span>
                  <span className="font-mono text-sm text-canvas mt-0.5 block">
                    {activeChapter.altitude}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <Thermometer className="w-4 h-4 text-terracotta mb-2" />
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Clima
                  </span>
                  <span className="font-mono text-sm text-canvas mt-0.5 block">
                    {activeChapter.temperature}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <Compass className="w-4 h-4 text-cyan-300 mb-2" />
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Zona
                  </span>
                  <span className="text-xs text-canvas mt-0.5 block truncate">
                    {activeChapter.region}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onSelectHotelById(activeChapter.signatureHotelId)}
                className="inline-flex items-center gap-2.5 rounded-full bg-canvas text-obsidian hover:bg-gold font-semibold text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-all cursor-pointer"
              >
                Explorar {activeChapter.signatureHotelName}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* RIGHT SCROLLING PARALLAX GALLERY COLUMN */}
          <div className="lg:col-span-7 space-y-12 lg:space-y-24">
            {REGION_CHAPTERS.map((chapter, idx) => (
              <ChapterVisualBlock
                key={chapter.id}
                chapter={chapter}
                onActivate={() => setActiveIndex(idx)}
                onSelectHotelById={onSelectHotelById}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
