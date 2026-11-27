"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles, PhoneCall } from "lucide-react";
import { DTOURS_BRAND, type PlanMode } from "@/data/hotels";

interface WhatsAppFloatingButtonProps {
  checkIn: string;
  checkOut: string;
  guests: number;
  planMode: PlanMode;
}

function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.78-1.78a12.74 12.74 0 0 0 6.12 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05a12.72 12.72 0 0 0-9.05-3.73Zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.6 10.6 0 0 1-1.63-5.65c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.86-4.77 10.62-10.62 10.62Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.44 5.45 4.82.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export function WhatsAppFloatingButton({
  checkIn,
  checkOut,
  guests,
  planMode,
}: WhatsAppFloatingButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const planLabel =
    planMode === "todo_incluido" ? "Plan Todo Incluido" : "Solo Alojamiento";

  const quickTopics = [
    {
      label: "Cotizar mi estancia actual",
      sub: `${checkIn} → ${checkOut} · ${guests} pers. (${planLabel})`,
      message: `Hola D'Tours Hoteles & Turismo, quiero cotizar una reserva en modalidad ${planLabel} del ${checkIn} al ${checkOut} para ${guests} ${guests === 1 ? "viajero" : "viajeros"}.`,
    },
    {
      label: "Planes Caribe, Coveñas e Isla Palma",
      sub: "Cartagena, Santa Marta y Golfo de Morrosquillo",
      message:
        "Hola D'Tours, me gustaría recibir información y tarifas de sus hoteles y planes Todo Incluido en Cartagena, Santa Marta, Coveñas e Isla Palma.",
    },
    {
      label: "Grupos, Familias y Eventos",
      sub: "Salidas desde Medellín y planes corporativos",
      message:
        "Hola D'Tours, deseo asesoría para un viaje grupal / evento empresarial con alojamiento y tours en Colombia.",
    },
  ];

  const buildWaUrl = (baseHref: string, text: string) =>
    `${baseHref}?text=${encodeURIComponent(text)}`;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end gap-3 print:hidden">
      {/* Expandable Concierge Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[320px] sm:w-[350px] rounded-[1.5rem] bg-obsidian/96 backdrop-blur-2xl text-canvas border border-gold/30 shadow-2xl shadow-black/55 overflow-hidden"
          >
            {/* Popover Header */}
            <div className="bg-dtours-ribbon px-5 py-4 flex items-center justify-between gap-3 border-b border-gold/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold leading-tight text-white">
                    WhatsApp D&apos;Tours
                  </p>
                  <p className="text-[11px] text-sky-100 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                    Asesoría en línea · Medellín
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat de WhatsApp"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Prompts */}
            <div className="p-4 space-y-2.5">
              <p className="text-[11px] text-canvas/75 leading-relaxed flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                Elige un tema para abrir WhatsApp con tu consulta lista:
              </p>

              <div className="space-y-2">
                {quickTopics.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWaUrl(
                      DTOURS_BRAND.whatsappPrimaryHref,
                      topic.message
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-white/12 bg-white/[0.05] hover:bg-white/[0.11] hover:border-gold/50 px-3.5 py-2.5 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-canvas group-hover:text-gold transition-colors">
                        {topic.label}
                      </span>
                      <Send className="w-3.5 h-3.5 text-[#25D366] shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <span className="block text-[10px] text-canvas/55 mt-0.5 truncate">
                      {topic.sub}
                    </span>
                  </a>
                ))}
              </div>

              {/* Direct Official Numbers */}
              <div className="pt-2.5 mt-1 border-t border-white/10 space-y-1.5">
                <span className="block text-[9px] uppercase tracking-[0.22em] text-gold font-semibold">
                  Líneas oficiales de reservas (solo mensajes)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={buildWaUrl(
                      DTOURS_BRAND.whatsappPrimaryHref,
                      quickTopics[0].message
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/18 hover:bg-[#25D366]/28 border border-[#25D366]/40 py-2 px-2 text-[11px] font-mono text-emerald-200 transition-colors"
                  >
                    <PhoneCall className="w-3 h-3 text-[#25D366]" />
                    314 804 0005
                  </a>
                  <a
                    href={buildWaUrl(
                      DTOURS_BRAND.whatsappSecondaryHref,
                      quickTopics[0].message
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 py-2 px-2 text-[11px] font-mono text-canvas/85 transition-colors"
                  >
                    <PhoneCall className="w-3 h-3 text-gold" />
                    318 572 8080
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating WhatsApp Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Abrir asesoría por WhatsApp de D'Tours"
        className="group relative flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5b] text-white pl-4 pr-4 sm:pr-5 py-3.5 shadow-[0_12px_35px_rgba(37,211,102,0.45)] border-2 border-white/35 transition-colors cursor-pointer"
      >
        {/* Subtle pulsing halo */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />
        )}
        <span className="relative flex items-center justify-center">
          {open ? (
            <X className="w-6 h-6" />
          ) : (
            <WhatsAppIcon className="w-6 h-6" />
          )}
        </span>
        <span className="relative hidden sm:inline text-xs font-bold uppercase tracking-[0.14em] pr-0.5">
          {open ? "Cerrar" : "WhatsApp"}
        </span>
      </motion.button>
    </div>
  );
}
