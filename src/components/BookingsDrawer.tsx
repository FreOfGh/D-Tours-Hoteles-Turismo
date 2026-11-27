"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ReceiptText, Trash2, Calendar, CheckCircle2 } from "lucide-react";
import type { CompletedBooking } from "@/components/PaymentGatewayModal";
import { formatMoney, type CurrencyCode } from "@/lib/payment";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface BookingsDrawerProps {
  isOpen: boolean;
  bookings: CompletedBooking[];
  currency: CurrencyCode;
  onClose: () => void;
  onClearAll: () => void;
}

export function BookingsDrawer({
  isOpen,
  bookings,
  currency,
  onClose,
  onClearAll,
}: BookingsDrawerProps) {
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    if (isOpen) pause();
    else resume();
    return () => resume();
  }, [isOpen, pause, resume]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] bg-obsidian/70 backdrop-blur-sm flex justify-end"
          data-lenis-prevent
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-canvas text-ink h-full shadow-2xl flex flex-col"
            data-lenis-prevent
          >
            <div className="bg-obsidian text-canvas px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ReceiptText className="w-5 h-5 text-gold" />
                <div>
                  <h3 className="font-display text-2xl leading-none text-gold-metallic font-bold">
                    Mis Reservas D&apos;Tours
                  </h3>
                  <span className="text-[11px] text-canvas/65">
                    Vouchers guardados localmente en esta demo
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar panel de reservas"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {bookings.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-6 py-16 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-obsidian/5 flex items-center justify-center text-ink-muted">
                    <ReceiptText className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-2xl text-obsidian">
                    Aún no tienes reservas
                  </h4>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    Elige cualquiera de los hoteles de D&apos;Tours Hoteles &amp;
                    Turismo en modalidad Solo Hotel o Todo Incluido y prueba
                    D&apos;Tours Pay para emitir tu voucher digital.
                  </p>
                </div>
              ) : (
                bookings.map((b) => (
                  <div
                    key={b.bookingCode}
                    className="rounded-2xl bg-white border border-obsidian/10 overflow-hidden shadow-sm"
                  >
                    <div className="relative h-28 w-full">
                      <Image
                        src={b.hotelImage}
                        alt={b.hotelName}
                        fill
                        sizes="400px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/25 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-2.5 py-0.5 text-[10px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" />
                          Confirmada
                        </span>
                        <span className="rounded-full bg-obsidian/75 text-gold px-2.5 py-0.5 text-[10px] font-semibold">
                          {b.planMode === "todo_incluido"
                            ? "Todo Incluido"
                            : "Solo Hotel"}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-canvas">
                        <span className="font-mono text-[10px] text-gold block">
                          {b.bookingCode} · Aut. #{b.authCode}
                        </span>
                        <h4 className="font-display text-xl leading-tight">
                          {b.hotelName}
                        </h4>
                      </div>
                    </div>

                    <div className="p-4 space-y-2.5 text-xs">
                      <p className="font-medium text-obsidian">{b.roomName}</p>
                      <div className="flex items-center gap-2 text-ink-muted font-mono text-[11px]">
                        <Calendar className="w-3.5 h-3.5 text-terracotta" />
                        <span>
                          {b.checkIn} → {b.checkOut} ({b.nights}n · {b.guests} pers.)
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-2.5 border-t border-obsidian/8">
                        <span className="text-[11px] text-ink-muted">
                          {b.paymentMethodLabel}
                        </span>
                        <span className="font-mono font-bold text-emerald-deep text-sm">
                          {formatMoney(b.totalCOP, currency)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bookings.length > 0 && (
              <div className="p-4 border-t border-obsidian/10 bg-white">
                <button
                  onClick={onClearAll}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-red-200 text-red-700 hover:bg-red-50 py-2.5 text-xs font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Limpiar historial de esta demo
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
