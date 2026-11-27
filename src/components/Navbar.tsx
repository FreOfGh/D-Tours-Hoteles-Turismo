"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import { ReceiptText, Menu, X, MessageCircle } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { DTOURS_BRAND } from "@/data/hotels";
import type { CurrencyCode } from "@/lib/payment";

interface NavbarProps {
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  bookingsCount: number;
  onOpenBookings: () => void;
  onQuickReserve: () => void;
}

export function Navbar({
  currency,
  onCurrencyChange,
  bookingsCount,
  onOpenBookings,
  onQuickReserve,
}: NavbarProps) {
  const { scrollY } = useScroll();
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setScrolled(latest > 60);
    });
  }, [scrollY]);

  const navLinks = [
    { label: "Destinos", target: "#destinos" },
    { label: "Hoteles y Planes", target: "#coleccion" },
    { label: "Experiencias", target: "#experiencias" },
    { label: "D'Tours Pay", target: "#garantia" },
  ];

  const handleNav = (target: string) => {
    setMobileOpen(false);
    scrollTo(target);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian/92 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl shadow-black/25"
          : "bg-gradient-to-b from-obsidian/80 via-obsidian/35 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Official D'Tours Logo Brand Mark */}
        <button
          onClick={() => scrollTo(0)}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <span className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_4px_14px_rgba(0,136,238,0.45)]">
            <Image
              src="/media/dtours-logo.png"
              alt="Logo oficial D'Tours Hoteles & Turismo"
              fill
              priority
              sizes="56px"
              className="object-contain"
            />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl sm:text-[1.7rem] tracking-[0.04em] text-gold-metallic leading-none font-bold">
                {DTOURS_BRAND.name}
              </span>
              <span className="hidden xl:inline-block rounded-full border border-gold/40 bg-gold/12 px-2 py-0.5 font-mono text-[9px] text-gold">
                RNT {DTOURS_BRAND.rntCodes[0]}
              </span>
            </div>
            <span className="block text-[9px] tracking-[0.26em] uppercase text-sky-200/95 mt-0.5 font-medium">
              {DTOURS_BRAND.subtitle}
            </span>
          </div>
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <button
              key={item.target}
              onClick={() => handleNav(item.target)}
              className="text-xs uppercase tracking-[0.18em] text-canvas/82 hover:text-gold transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* WhatsApp Direct Concierge */}
          <a
            href={DTOURS_BRAND.whatsappPrimaryHref}
            target="_blank"
            rel="noopener noreferrer"
            title={`WhatsApp Reservas ${DTOURS_BRAND.whatsappPrimary}`}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 hover:bg-emerald-500/25 px-3 py-2 text-[11px] text-emerald-200 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-300" />
            <span>WhatsApp</span>
          </a>

          {/* Currency switcher */}
          <div className="hidden sm:flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-mono">
            {(["COP", "USD"] as const).map((code) => (
              <button
                key={code}
                onClick={() => onCurrencyChange(code)}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  currency === code
                    ? "bg-gold text-obsidian font-semibold"
                    : "text-canvas/70 hover:text-canvas"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Saved bookings button */}
          <button
            onClick={onOpenBookings}
            className="relative flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs text-canvas transition-colors cursor-pointer"
            aria-label="Mis reservas"
          >
            <ReceiptText className="w-3.5 h-3.5 text-gold" />
            <span className="hidden md:inline">Mis reservas</span>
            {bookingsCount > 0 && (
              <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-white text-[10px] font-semibold flex items-center justify-center">
                {bookingsCount}
              </span>
            )}
          </button>

          {/* Primary CTA */}
          <button
            onClick={onQuickReserve}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ffd86b] via-[#f4b829] to-[#e09b14] hover:brightness-105 text-obsidian font-bold text-xs uppercase tracking-[0.14em] px-5 py-2.5 transition-all shadow-lg shadow-gold/25 cursor-pointer"
          >
            Reservar
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full border border-white/15 text-canvas cursor-pointer"
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-5 rounded-2xl bg-obsidian-elevated/95 backdrop-blur-xl border border-white/10 p-5 space-y-4 shadow-2xl">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNav(item.target)}
                className="text-left text-xs uppercase tracking-[0.2em] text-canvas/85 hover:text-gold py-1.5"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-mono">
              {(["COP", "USD"] as const).map((code) => (
                <button
                  key={code}
                  onClick={() => onCurrencyChange(code)}
                  className={`px-3 py-1 rounded-full ${
                    currency === code
                      ? "bg-gold text-obsidian font-semibold"
                      : "text-canvas/70"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileOpen(false);
                onQuickReserve();
              }}
              className="rounded-full bg-gold text-obsidian font-semibold text-xs uppercase tracking-[0.14em] px-5 py-2.5"
            >
              Reservar ahora
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
