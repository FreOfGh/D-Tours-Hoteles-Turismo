"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { DTOURS_BRAND, HOTELS, MEDIA_CREDITS } from "@/data/hotels";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface FooterProps {
  onSelectHotelById: (id: string) => void;
}

export function Footer({ onSelectHotelById }: FooterProps) {
  const { scrollTo } = useSmoothScroll();
  const [showCredits, setShowCredits] = useState(false);

  return (
    <footer className="bg-[#030d22] text-canvas border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <span className="block font-display text-3xl font-bold tracking-wide leading-none text-gold-metallic">
                {DTOURS_BRAND.name}
              </span>
              <span className="block text-[10px] tracking-[0.28em] uppercase text-sky-200 mt-1.5 font-medium">
                {DTOURS_BRAND.subtitle}
              </span>
            </div>

            <p className="text-sm text-canvas/75 leading-relaxed max-w-md">
              <em>“{DTOURS_BRAND.sloganPrimary}.”</em>{" "}
              {DTOURS_BRAND.sloganSecondary}. Agencia operadora y
              comercializadora hotelera con sede en {DTOURS_BRAND.headquarters}.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[11px] font-mono text-gold">
                <ShieldCheck className="w-3.5 h-3.5" />
                RNT {DTOURS_BRAND.rntCodes.join(" · ")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-canvas/80">
                <MapPin className="w-3.5 h-3.5 text-terracotta" />
                {DTOURS_BRAND.headquarters}
              </span>
            </div>

            {/* Official WhatsApp & Social Channels */}
            <div className="pt-2 space-y-2 text-xs">
              <div className="flex flex-wrap gap-2">
                <a
                  href={DTOURS_BRAND.whatsappPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 px-3.5 py-1.5 text-emerald-200 font-mono transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  {DTOURS_BRAND.whatsappPrimary}
                </a>
                <a
                  href={DTOURS_BRAND.whatsappSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 px-3.5 py-1.5 text-emerald-200 font-mono transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  {DTOURS_BRAND.whatsappSecondary}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-canvas/60 pt-1">
                <a
                  href={DTOURS_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Instagram {DTOURS_BRAND.instagram}
                </a>
                <a
                  href={DTOURS_BRAND.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  YouTube {DTOURS_BRAND.youtube}
                </a>
                <a
                  href={DTOURS_BRAND.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Facebook /DTours
                </a>
              </div>
            </div>
          </div>

          {/* Destinations */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
              Hoteles &amp; Destinos D&apos;Tours
            </h4>
            <ul className="space-y-2 text-sm text-canvas/72">
              {HOTELS.map((hotel) => (
                <li key={hotel.id}>
                  <button
                    onClick={() => onSelectHotelById(hotel.id)}
                    className="hover:text-gold transition-colors text-left cursor-pointer"
                  >
                    {hotel.name}{" "}
                    <span className="text-canvas/42">· {hotel.city}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Guide */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.26em] text-gold font-semibold">
              Navegación &amp; Cupones Demo
            </h4>
            <ul className="space-y-2 text-sm text-canvas/72">
              <li>
                <button
                  onClick={() => scrollTo("#destinos")}
                  className="hover:text-gold cursor-pointer"
                >
                  Rutas Parallax por Colombia
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("#coleccion")}
                  className="hover:text-gold cursor-pointer"
                >
                  Solo Hotel y Todo Incluido
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("#experiencias")}
                  className="hover:text-gold cursor-pointer"
                >
                  Galería Horizontal Parallax
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("#garantia")}
                  className="hover:text-gold cursor-pointer"
                >
                  Pasarela D&apos;Tours Pay
                </button>
              </li>
            </ul>
            <div className="pt-2 text-xs text-canvas/60 font-mono space-y-1">
              <div>
                Cupones demo: <span className="text-gold">DTOURS15</span> ·{" "}
                <span className="text-gold">CARIBE2026</span> ·{" "}
                <span className="text-gold">MAGIA20</span>
              </div>
              <div className="text-[10px] text-canvas/45">
                Entorno demostrativo seguro · No procesa pagos reales
              </div>
            </div>
          </div>
        </div>

        {/* Free-to-Use HD Multimedia Attribution Accordion */}
        <div className="pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-canvas/50">
              © 2026 D&apos;Tours Hoteles &amp; Turismo (Propuesta Demo
              Interactiva Parallax). Fotografía HD de uso libre bajo licencias
              CC0 / Creative Commons.
            </p>
            <button
              onClick={() => setShowCredits((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs text-canvas/85 transition-colors cursor-pointer"
            >
              <span>Créditos multimedia HD libres ({MEDIA_CREDITS.length})</span>
              {showCredits ? (
                <ChevronUp className="w-3.5 h-3.5 text-gold" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-gold" />
              )}
            </button>
          </div>

          {showCredits && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {MEDIA_CREDITS.map((credit) => (
                <div
                  key={credit.file}
                  className="rounded-xl border border-white/8 bg-obsidian/60 p-3 space-y-1"
                >
                  <p className="font-medium text-canvas/90 leading-snug">
                    {credit.title}
                  </p>
                  <p className="text-canvas/55">
                    Autor: <span className="text-canvas/80">{credit.author}</span>
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-gold">
                    <span>{credit.license}</span>
                    <span className="inline-flex items-center gap-1 text-canvas/50">
                      {credit.source}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
