"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Lock,
  ShieldCheck,
  CreditCard,
  Building2,
  Smartphone,
  Check,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Printer,
  ChevronRight,
  ChevronLeft,
  Tag,
  Calendar,
  Users,
  Wifi,
  RefreshCw,
  KeyRound,
  Info,
  BedDouble,
  UtensilsCrossed,
} from "lucide-react";
import {
  DTOURS_BRAND,
  HOTELS,
  COLOMBIAN_BANKS,
  TEST_CARDS,
  PROMO_CODES,
  type Hotel,
  type PlanMode,
  type RoomCategory,
} from "@/data/hotels";
import {
  calculateInvoice,
  calculateNights,
  detectCardBrand,
  digitsOnly,
  formatCardNumber,
  formatExpiry,
  formatMoney,
  generateAuthCode,
  generateBookingCode,
  generateCusCode,
  getCardScenario,
  luhnCheck,
  validateExpiry,
  type CardBrand,
  type CurrencyCode,
} from "@/lib/payment";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export interface CompletedBooking {
  bookingCode: string;
  authCode: string;
  cusCode?: string;
  createdAt: string;
  hotelId: string;
  hotelName: string;
  hotelCity: string;
  hotelImage: string;
  roomName: string;
  planMode: PlanMode;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  guestDocType: string;
  guestDocNumber: string;
  addons: string[];
  paymentMethodLabel: string;
  installments: number;
  totalCOP: number;
  ivaAmountCOP: number;
  isForeignExempt: boolean;
  promoApplied: string | null;
}

interface PaymentGatewayModalProps {
  isOpen: boolean;
  initialHotel: Hotel;
  initialRoom: RoomCategory;
  initialPlanMode: PlanMode;
  checkIn: string;
  checkOut: string;
  guests: number;
  currency: CurrencyCode;
  onClose: () => void;
  onBookingCompleted: (booking: CompletedBooking) => void;
}

type CheckoutStep = 1 | 2 | 3 | 4;
type PaymentTab = "card" | "pse" | "nequi";

const PROCESSING_STAGES = [
  "Encriptando datos de pago (TLS 1.3 · Tokenización PCI-DSS)",
  "Evaluando scoring antifraude y reglas de seguridad bancaria",
  "Conectando con red emisora colombiana (Redeban / Credibanco)",
  "Confirmando disponibilidad inmediata con D'Tours Hoteles & Turismo",
];

function DeterministicQRCode({ seed }: { seed: string }) {
  const size = 15;
  const cells: boolean[] = [];
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 5 && c < 5;
      const inTopRight = r < 5 && c >= size - 5;
      const inBottomLeft = r >= size - 5 && c < 5;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r < 5 ? r : r - (size - 5);
        const lc = c < 5 ? c : c - (size - 5);
        const border = lr === 0 || lr === 4 || lc === 0 || lc === 4;
        const center = lr === 2 && lc === 2;
        cells.push(border || center);
      } else {
        const v = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        cells.push(v % 3 !== 0);
      }
    }
  }
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-24 h-24 rounded-lg bg-white p-1.5 border border-obsidian/15 shrink-0"
      aria-label={`Código QR de reserva ${seed}`}
    >
      {cells.map((filled, i) =>
        filled ? (
          <rect
            key={i}
            x={i % size}
            y={Math.floor(i / size)}
            width={1}
            height={1}
            fill="#0a1822"
          />
        ) : null
      )}
    </svg>
  );
}

function InteractiveCardPreview({
  number,
  holder,
  expiry,
  cvv,
  brand,
  flipped,
}: {
  number: string;
  holder: string;
  expiry: string;
  cvv: string;
  brand: CardBrand;
  flipped: boolean;
}) {
  const themes: Record<CardBrand, string> = {
    visa: "from-[#041842] via-[#0047cc] to-[#020d26]",
    mastercard: "from-[#091c42] via-[#133378] to-[#040e24]",
    amex: "from-[#062452] via-[#0066cc] to-[#041330]",
    diners: "from-[#0a1d47] via-[#173a8a] to-[#050f29]",
    unknown: "from-[#041330] via-[#0047cc] to-[#082052]",
  };

  const brandNames: Record<CardBrand, string> = {
    visa: "VISA",
    mastercard: "MASTERCARD",
    amex: "AMEX",
    diners: "DINERS CLUB",
    unknown: "D'TOURS PAY",
  };

  const displayNumber = number || "•••• •••• •••• ••••";

  return (
    <div className="perspective-1000 w-full max-w-[360px] mx-auto aspect-[1.586/1]">
      <div
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* CARD FRONT */}
        <div
          className={`absolute inset-0 rounded-[1.35rem] bg-gradient-to-br ${themes[brand]} p-5 sm:p-6 text-canvas shadow-2xl border border-white/15 backface-hidden flex flex-col justify-between overflow-hidden`}
        >
          <div className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-gold/15 blur-2xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-14 w-40 h-40 rounded-full bg-terracotta/15 blur-2xl pointer-events-none" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-7 rounded-md bg-gradient-to-br from-[#f0d697] via-[#dfa844] to-[#9b7226] border border-white/30 flex items-center justify-center">
                <div className="w-6 h-4 border border-black/25 rounded-[2px]" />
              </div>
              <Wifi className="w-4 h-4 rotate-90 text-white/50" />
            </div>

            {brand === "mastercard" ? (
              <div className="flex items-center">
                <span className="w-6 h-6 rounded-full bg-[#EB001B]/90" />
                <span className="w-6 h-6 rounded-full bg-[#F79E1B]/90 -ml-2.5" />
              </div>
            ) : (
              <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] text-gold">
                {brandNames[brand]}
              </span>
            )}
          </div>

          <div className="relative">
            <p className="font-mono text-lg sm:text-[1.22rem] tracking-[0.14em] text-white drop-shadow">
              {displayNumber}
            </p>
          </div>

          <div className="relative flex items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="block text-[9px] uppercase tracking-[0.22em] text-white/50">
                Titular
              </span>
              <span className="block font-mono text-xs uppercase tracking-wider truncate">
                {holder || "NOMBRE DEL TITULAR"}
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="block text-[9px] uppercase tracking-[0.22em] text-white/50">
                Vence
              </span>
              <span className="block font-mono text-xs">
                {expiry || "MM/AA"}
              </span>
            </div>
          </div>
        </div>

        {/* CARD BACK */}
        <div
          className={`absolute inset-0 rounded-[1.35rem] bg-gradient-to-br ${themes[brand]} text-canvas shadow-2xl border border-white/15 backface-hidden rotate-y-180 flex flex-col justify-between py-5 overflow-hidden`}
        >
          <div className="w-full h-11 bg-black/80 mt-1" />
          <div className="px-6 space-y-2">
            <span className="block text-[9px] uppercase tracking-[0.22em] text-white/55 text-right">
              Código de seguridad (CVV / CVC)
            </span>
            <div className="h-9 rounded bg-white/92 text-obsidian flex items-center justify-end px-3 font-mono font-bold tracking-[0.25em] text-sm">
              {cvv || "•••"}
            </div>
          </div>
          <div className="px-6 flex items-center justify-between text-[10px] text-white/50 font-mono">
            <span>D&apos;TOURS PAY · PCI-DSS DEMO</span>
            <span>{brandNames[brand]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PaymentGatewayModal({
  isOpen,
  initialHotel,
  initialRoom,
  initialPlanMode,
  checkIn: initialCheckIn,
  checkOut: initialCheckOut,
  guests: initialGuests,
  currency,
  onClose,
  onBookingCompleted,
}: PaymentGatewayModalProps) {
  const { pause, resume } = useSmoothScroll();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [hotel, setHotel] = useState<Hotel>(initialHotel);
  const [room, setRoom] = useState<RoomCategory>(initialRoom);
  const [planMode, setPlanMode] = useState<PlanMode>(initialPlanMode);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [promoError, setPromoError] = useState("");
  const [isForeignExempt, setIsForeignExempt] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("+57 ");
  const [guestDocType, setGuestDocType] = useState("CC");
  const [guestDocNumber, setGuestDocNumber] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [guestErrors, setGuestErrors] = useState<Record<string, string>>({});

  const [paymentTab, setPaymentTab] = useState<PaymentTab>("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [installments, setInstallments] = useState(1);
  const [cardFlipped, setCardFlipped] = useState(false);

  const [psePersonType, setPsePersonType] = useState<"natural" | "juridica">(
    "natural"
  );
  const [pseBankId, setPseBankId] = useState(COLOMBIAN_BANKS[0].id);
  const [nequiPhone, setNequiPhone] = useState("314 804 0005");

  const [paymentError, setPaymentError] = useState<{
    code: string;
    title: string;
    message: string;
  } | null>(null);
  const [processingStage, setProcessingStage] = useState<number | null>(null);

  const [show3ds, setShow3ds] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("482910");
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");

  const [showPsePortal, setShowPsePortal] = useState(false);
  const [pendingCus, setPendingCus] = useState("");

  const [showNequiWait, setShowNequiWait] = useState(false);
  const [nequiSeconds, setNequiSeconds] = useState(179);

  const [completedBooking, setCompletedBooking] =
    useState<CompletedBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      pause();
    } else {
      resume();
    }
    return () => resume();
  }, [isOpen, pause, resume]);

  useEffect(() => {
    if (!showNequiWait) return;
    const id = setInterval(() => {
      setNequiSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [showNequiWait]);

  const nights = calculateNights(checkIn, checkOut);
  const selectedAddons = useMemo(
    () => hotel.addons.filter((a) => selectedAddonIds.includes(a.id)),
    [hotel.addons, selectedAddonIds]
  );
  const addonsTotalCOP = selectedAddons.reduce((acc, a) => acc + a.priceCOP, 0);

  const invoice = useMemo(
    () =>
      calculateInvoice({
        roomPricePerNightCOP: room.pricePerNightCOP,
        allInclusiveSupplementPerGuestNightCOP:
          room.allInclusiveSupplementPerGuestNightCOP,
        planMode,
        nights,
        addonsTotalCOP,
        promoCode: appliedPromo,
        isForeignExempt,
        guests,
      }),
    [
      room.pricePerNightCOP,
      room.allInclusiveSupplementPerGuestNightCOP,
      planMode,
      nights,
      addonsTotalCOP,
      appliedPromo,
      isForeignExempt,
      guests,
    ]
  );

  const cardBrand = detectCardBrand(cardNumber);
  const cleanCardDigits = digitsOnly(cardNumber);
  const isCardNumberValid = luhnCheck(cardNumber);
  const expiryCheck = validateExpiry(cardExpiry);
  const expectedCvvLen = cardBrand === "amex" ? 4 : 3;

  const handleApplyPromo = (codeOverride?: string) => {
    const raw = (codeOverride ?? promoInput).trim().toUpperCase();
    if (!raw) {
      setAppliedPromo("");
      setPromoError("");
      return;
    }
    if (PROMO_CODES[raw]) {
      setPromoInput(raw);
      setAppliedPromo(raw);
      setPromoError("");
    } else {
      setPromoError("Código no encontrado. Prueba DTOURS15 o CARIBE2026.");
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const autofillDemoGuest = () => {
    setGuestName("Camila Restrepo Gómez");
    setGuestEmail("camila.restrepo@ejemplo.co");
    setGuestPhone("+57 315 842 9104");
    setGuestDocType("CC");
    setGuestDocNumber("1037648291");
    setSpecialRequests(
      "Viaje familiar desde Medellín. Solicitamos confirmación de horarios de check-in y tours."
    );
    setGuestErrors({});
  };

  const validateGuestAndContinue = () => {
    const errs: Record<string, string> = {};
    if (guestName.trim().length < 4) errs.guestName = "Ingresa nombre y apellido.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim()))
      errs.guestEmail = "Correo electrónico inválido.";
    if (digitsOnly(guestPhone).length < 10)
      errs.guestPhone = "Ingresa un teléfono válido.";
    if (guestDocNumber.trim().length < 5)
      errs.guestDocNumber = "Ingresa el número de documento.";

    setGuestErrors(errs);
    if (Object.keys(errs).length === 0) {
      if (!cardHolder) {
        setCardHolder(guestName.toUpperCase());
      }
      setStep(3);
    }
  };

  const runProcessingAndFinalize = async (opts: {
    methodLabel: string;
    cusCode?: string;
    decline?: { code: string; title: string; message: string };
    trigger3ds?: boolean;
  }) => {
    setPaymentError(null);
    for (let i = 0; i < PROCESSING_STAGES.length; i++) {
      setProcessingStage(i);
      await new Promise((r) => setTimeout(r, 520));
      if (i === 2 && opts.trigger3ds) {
        setProcessingStage(null);
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        setGeneratedOtp(otp);
        setOtpInput("");
        setOtpError("");
        setShow3ds(true);
        return;
      }
      if (i === 2 && opts.decline) {
        setProcessingStage(null);
        setPaymentError(opts.decline);
        return;
      }
    }

    const booking: CompletedBooking = {
      bookingCode: generateBookingCode(),
      authCode: generateAuthCode(),
      cusCode: opts.cusCode,
      createdAt: new Date().toLocaleString("es-CO", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelCity: `${hotel.city}, ${hotel.department}`,
      hotelImage: hotel.heroImage,
      roomName: room.name,
      planMode,
      checkIn,
      checkOut,
      nights,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      guestDocType,
      guestDocNumber,
      addons: selectedAddons.map((a) => a.title),
      paymentMethodLabel: opts.methodLabel,
      installments: paymentTab === "card" ? installments : 1,
      totalCOP: invoice.totalCOP,
      ivaAmountCOP: invoice.ivaAmountCOP,
      isForeignExempt,
      promoApplied: invoice.appliedPromoCode,
    };

    setProcessingStage(null);
    setCompletedBooking(booking);
    onBookingCompleted(booking);
    setStep(4);
  };

  const handleCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);

    if (!isCardNumberValid) {
      setPaymentError({
        code: "VAL-14",
        title: "Número de tarjeta inválido",
        message:
          "El número ingresado no supera la verificación Luhn. Puedes elegir una de las tarjetas de prueba abajo.",
      });
      return;
    }
    if (!expiryCheck.valid) {
      setPaymentError({
        code: "VAL-54",
        title: "Fecha de expiración inválida",
        message: expiryCheck.message || "Verifica el mes y año de vencimiento.",
      });
      return;
    }
    if (digitsOnly(cardCvv).length !== expectedCvvLen) {
      setPaymentError({
        code: "VAL-82",
        title: "Código CVV incompleto",
        message: `Ingresa los ${expectedCvvLen} dígitos del código de seguridad.`,
      });
      return;
    }
    if (cardHolder.trim().length < 4) {
      setPaymentError({
        code: "VAL-03",
        title: "Titular requerido",
        message: "Ingresa el nombre tal como aparece en la tarjeta.",
      });
      return;
    }

    const scenario = getCardScenario(cardNumber);
    const last4 = cleanCardDigits.slice(-4);
    const label = `${cardBrand.toUpperCase()} •••• ${last4}`;

    if (scenario === "insufficient_funds") {
      await runProcessingAndFinalize({
        methodLabel: label,
        decline: {
          code: "ISO-8583 · CÓDIGO 51",
          title: "Transacción rechazada — Fondos insuficientes",
          message:
            "El banco emisor reportó saldo o cupo disponible insuficiente para esta operación. Intenta con otra tarjeta, PSE o Nequi.",
        },
      });
      return;
    }

    if (scenario === "fraud_declined") {
      await runProcessingAndFinalize({
        methodLabel: label,
        decline: {
          code: "ISO-8583 · CÓDIGO 59",
          title: "Operación bloqueada por prevención antifraude",
          message:
            "El motor de riesgo bancario detuvo preventivamente este cargo. Usa la tarjeta Visa aprobada o completa el desafío 3DS.",
        },
      });
      return;
    }

    if (scenario === "3ds") {
      await runProcessingAndFinalize({
        methodLabel: label,
        trigger3ds: true,
      });
      return;
    }

    await runProcessingAndFinalize({ methodLabel: label });
  };

  const handleConfirm3ds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedOtp) {
      setOtpError("Código OTP incorrecto. Usa el código enviado en el SMS simulado.");
      return;
    }
    setShow3ds(false);
    const last4 = cleanCardDigits.slice(-4);
    await runProcessingAndFinalize({
      methodLabel: `${cardBrand.toUpperCase()} 3DS •••• ${last4}`,
    });
  };

  const handleStartPse = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    setPendingCus(generateCusCode());
    setShowPsePortal(true);
  };

  const handleApprovePse = async () => {
    setShowPsePortal(false);
    const bank = COLOMBIAN_BANKS.find((b) => b.id === pseBankId);
    await runProcessingAndFinalize({
      methodLabel: `PSE · ${bank?.name ?? "Banco Colombiano"}`,
      cusCode: pendingCus,
    });
  };

  const handleCancelPse = () => {
    setShowPsePortal(false);
    setPaymentError({
      code: "PSE-CANCELLED",
      title: "Débito PSE cancelado por el usuario",
      message: `La referencia ${pendingCus} fue anulada en el portal bancario sin realizar ningún débito.`,
    });
  };

  const handleStartNequi = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    if (digitsOnly(nequiPhone).length < 10) {
      setPaymentError({
        code: "NEQ-10",
        title: "Celular Nequi inválido",
        message: "Ingresa un número móvil colombiano de 10 dígitos.",
      });
      return;
    }
    setNequiSeconds(179);
    setShowNequiWait(true);
  };

  const handleApproveNequi = async () => {
    setShowNequiWait(false);
    await runProcessingAndFinalize({
      methodLabel: `Nequi Push · +57 ${nequiPhone}`,
    });
  };

  const handleDeclineNequi = () => {
    setShowNequiWait(false);
    setPaymentError({
      code: "NEQ-DECLINED",
      title: "Solicitud rechazada desde la app Nequi",
      message: "Puedes volver a enviar el cobro Push o elegir otro medio de pago.",
    });
  };

  const selectedBank =
    COLOMBIAN_BANKS.find((b) => b.id === pseBankId) ?? COLOMBIAN_BANKS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-obsidian/86 backdrop-blur-lg flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-6xl max-h-[94vh] overflow-y-auto rounded-[2rem] bg-canvas text-ink shadow-2xl border border-white/15"
            data-lenis-prevent
          >
            {/* TOP GATEWAY HEADER */}
            <div className="sticky top-0 z-30 bg-obsidian text-canvas px-5 sm:px-8 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-deep border border-gold/45 flex items-center justify-center text-gold">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xl font-bold tracking-wide text-gold-metallic">
                      D&apos;Tours Pay
                    </span>
                    <span className="rounded-full bg-gold/20 border border-gold/40 text-gold px-2.5 py-0.5 text-[10px] font-mono uppercase">
                      Simulación Realista · Modo Demo
                    </span>
                  </div>
                  <p className="text-[11px] text-canvas/70">
                    {DTOURS_BRAND.legalName} · RNT{" "}
                    {DTOURS_BRAND.rntCodes.join(" · ")} · Sin cargos reales
                  </p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-2 text-xs">
                {[
                  { n: 1, label: "Plan y Hotel" },
                  { n: 2, label: "Viajero" },
                  { n: 3, label: "Pago Seguro" },
                  { n: 4, label: "Voucher" },
                ].map((s) => (
                  <div key={s.n} className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-all ${
                        step === s.n
                          ? "bg-gold text-obsidian font-semibold"
                          : step > s.n
                          ? "bg-emerald-deep text-canvas"
                          : "bg-white/10 text-canvas/55"
                      }`}
                    >
                      {step > s.n ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <span className="font-mono text-[10px]">{s.n}</span>
                      )}
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                aria-label="Cerrar pasarela de pagos"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-canvas transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* MAIN CONTENT GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div
                className={`${
                  step === 4 ? "lg:col-span-12" : "lg:col-span-7 xl:col-span-8"
                } p-5 sm:p-8`}
              >
                {/* STEP 1: STAY CONFIGURATION & PLAN MODE */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-terracotta font-semibold">
                        Paso 1 de 3 · D&apos;Tours On Line
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl text-obsidian mt-1">
                        Configura tu hotel y modalidad de plan
                      </h3>
                    </div>

                    {/* D'Tours Plan Mode Selector */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPlanMode("solo_hotel")}
                        className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                          planMode === "solo_hotel"
                            ? "border-emerald-deep bg-white shadow-md"
                            : "border-obsidian/10 bg-white/60 hover:border-obsidian/25"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-semibold text-sm text-obsidian">
                            <BedDouble className="w-4 h-4 text-emerald-deep" />
                            Solo Alojamiento (Solo Hotel)
                          </span>
                          {planMode === "solo_hotel" && (
                            <Check className="w-4 h-4 text-emerald-deep" />
                          )}
                        </div>
                        <p className="text-xs text-ink-muted mt-1">
                          Hospedaje con desayuno incluido y libertad total para
                          añadir tours opcionales.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPlanMode("todo_incluido")}
                        className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                          planMode === "todo_incluido"
                            ? "border-emerald-deep bg-emerald-deep/6 shadow-md"
                            : "border-obsidian/10 bg-white/60 hover:border-obsidian/25"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 font-semibold text-sm text-obsidian">
                            <UtensilsCrossed className="w-4 h-4 text-terracotta" />
                            Plan Excursión Todo Incluido
                          </span>
                          {planMode === "todo_incluido" && (
                            <Check className="w-4 h-4 text-emerald-deep" />
                          )}
                        </div>
                        <p className="text-xs text-ink-muted mt-1">
                          Alimentación completa, bebidas, actividades en el
                          hotel y acompañamiento D&apos;Tours.
                        </p>
                      </button>
                    </div>

                    {/* Hotel & Room Selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white border border-obsidian/10 p-4">
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-1.5">
                          Hotel aliado D&apos;Tours
                        </label>
                        <select
                          value={hotel.id}
                          onChange={(e) => {
                            const next = HOTELS.find((h) => h.id === e.target.value);
                            if (next) {
                              setHotel(next);
                              setRoom(next.rooms[0]);
                              setSelectedAddonIds([]);
                            }
                          }}
                          className="w-full text-sm font-semibold text-obsidian bg-transparent focus:outline-none cursor-pointer"
                        >
                          {HOTELS.map((h) => (
                            <option key={h.id} value={h.id}>
                              {h.name} ({h.city})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="rounded-2xl bg-white border border-obsidian/10 p-4">
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-1.5">
                          Tipo de habitación
                        </label>
                        <select
                          value={room.id}
                          onChange={(e) => {
                            const nextRoom = hotel.rooms.find(
                              (r) => r.id === e.target.value
                            );
                            if (nextRoom) setRoom(nextRoom);
                          }}
                          className="w-full text-sm font-semibold text-obsidian bg-transparent focus:outline-none cursor-pointer"
                        >
                          {hotel.rooms.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.name} — {formatMoney(r.pricePerNightCOP, currency)}/n
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Dates & Guests */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="rounded-2xl bg-white border border-obsidian/10 p-4">
                        <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-1.5">
                          <Calendar className="w-3 h-3 text-terracotta" />
                          Check-in
                        </label>
                        <input
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full font-mono text-sm font-medium text-obsidian bg-transparent focus:outline-none"
                        />
                      </div>

                      <div className="rounded-2xl bg-white border border-obsidian/10 p-4">
                        <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-1.5">
                          <Calendar className="w-3 h-3 text-terracotta" />
                          Check-out
                        </label>
                        <input
                          type="date"
                          value={checkOut}
                          min={checkIn}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full font-mono text-sm font-medium text-obsidian bg-transparent focus:outline-none"
                        />
                      </div>

                      <div className="rounded-2xl bg-white border border-obsidian/10 p-4">
                        <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted mb-1.5">
                          <Users className="w-3 h-3 text-terracotta" />
                          Viajeros
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full text-sm font-semibold text-obsidian bg-transparent focus:outline-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Viajero" : "Viajeros"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Curated D'Tours Excursions */}
                    <div>
                      <h4 className="font-display text-2xl text-obsidian mb-3">
                        Suma tours y traslados D&apos;Tours en {hotel.city}
                      </h4>
                      <div className="space-y-3">
                        {hotel.addons.map((addon) => {
                          const checked = selectedAddonIds.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddon(addon.id)}
                              className={`w-full text-left rounded-2xl p-4 border-2 transition-all flex items-start justify-between gap-4 cursor-pointer ${
                                checked
                                  ? "border-emerald-deep bg-emerald-deep/5"
                                  : "border-obsidian/10 bg-white hover:border-obsidian/25"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                                    checked
                                      ? "bg-emerald-deep border-emerald-deep text-white"
                                      : "border-obsidian/30 bg-white"
                                  }`}
                                >
                                  {checked && <Check className="w-3.5 h-3.5" />}
                                </span>
                                <div>
                                  <p className="font-semibold text-sm text-obsidian">
                                    {addon.title}
                                  </p>
                                  <p className="text-xs text-ink-muted mt-0.5">
                                    {addon.description} ·{" "}
                                    <span className="text-terracotta font-medium">
                                      {addon.duration}
                                    </span>
                                  </p>
                                </div>
                              </div>
                              <span className="font-mono text-xs sm:text-sm font-semibold text-obsidian shrink-0">
                                +{formatMoney(addon.priceCOP, currency)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Colombian Tourist VAT Exemption Checkbox */}
                    <label className="flex items-start gap-3 rounded-2xl bg-emerald-deep/6 border border-emerald-deep/15 p-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isForeignExempt}
                        onChange={(e) => setIsForeignExempt(e.target.checked)}
                        className="mt-1 accent-emerald-deep w-4 h-4 cursor-pointer"
                      />
                      <div className="text-xs leading-relaxed text-emerald-deep">
                        <span className="font-semibold block">
                          Extranjero no residente en Colombia (Exención de IVA 19%)
                        </span>
                        De acuerdo con el Art. 481 del Estatuto Tributario de
                        Colombia, turistas extranjeros con sello de ingreso
                        turístico quedan exentos del 19% de IVA en alojamiento.
                      </div>
                    </label>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-full bg-obsidian hover:bg-emerald-deep text-canvas font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all cursor-pointer"
                      >
                        Continuar a datos del viajero
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: GUEST INFORMATION */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-terracotta font-semibold">
                          Paso 2 de 3
                        </span>
                        <h3 className="font-display text-3xl sm:text-4xl text-obsidian mt-1">
                          Datos del viajero titular
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={autofillDemoGuest}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-deep/25 bg-emerald-deep/8 hover:bg-emerald-deep/15 text-emerald-deep px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Autocompletar datos demo
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-obsidian mb-1.5">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Ej. Camila Restrepo Gómez"
                          className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm focus:border-emerald-deep focus:outline-none"
                        />
                        {guestErrors.guestName && (
                          <p className="text-xs text-red-600 mt-1">
                            {guestErrors.guestName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-obsidian mb-1.5">
                          Correo electrónico *
                        </label>
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="nombre@correo.com"
                          className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm focus:border-emerald-deep focus:outline-none"
                        />
                        {guestErrors.guestEmail && (
                          <p className="text-xs text-red-600 mt-1">
                            {guestErrors.guestEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-obsidian mb-1.5">
                          WhatsApp / Teléfono móvil *
                        </label>
                        <input
                          type="tel"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="+57 315 842 9104"
                          className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm font-mono focus:border-emerald-deep focus:outline-none"
                        />
                        {guestErrors.guestPhone && (
                          <p className="text-xs text-red-600 mt-1">
                            {guestErrors.guestPhone}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-1">
                          <label className="block text-xs font-medium text-obsidian mb-1.5">
                            Doc.
                          </label>
                          <select
                            value={guestDocType}
                            onChange={(e) => setGuestDocType(e.target.value)}
                            className="w-full rounded-xl bg-white border border-obsidian/15 px-2.5 py-3 text-sm focus:border-emerald-deep focus:outline-none"
                          >
                            <option value="CC">CC</option>
                            <option value="CE">CE</option>
                            <option value="PA">Pasaporte</option>
                          </select>
                        </div>
                        <div className="col-span-2">
                          <label className="block text-xs font-medium text-obsidian mb-1.5">
                            Número de documento *
                          </label>
                          <input
                            type="text"
                            value={guestDocNumber}
                            onChange={(e) => setGuestDocNumber(e.target.value)}
                            placeholder="1037648291"
                            className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm font-mono focus:border-emerald-deep focus:outline-none"
                          />
                          {guestErrors.guestDocNumber && (
                            <p className="text-xs text-red-600 mt-1">
                              {guestErrors.guestDocNumber}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-obsidian mb-1.5">
                        Solicitudes especiales al asesor D&apos;Tours (opcional)
                      </label>
                      <textarea
                        rows={3}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Ej. Viaje en familia, celebración de cumpleaños, requerimiento de transporte desde Medellín..."
                        className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm focus:border-emerald-deep focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-obsidian hover:bg-obsidian/5 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Volver
                      </button>
                      <button
                        type="button"
                        onClick={validateGuestAndContinue}
                        className="inline-flex items-center gap-2 rounded-full bg-obsidian hover:bg-emerald-deep text-canvas font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 transition-all cursor-pointer"
                      >
                        Ir a D&apos;Tours Pay
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: REALISTIC COLOMBIAN PAYMENT GATEWAY */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-terracotta font-semibold">
                        Paso 3 de 3 · Pasarela D&apos;Tours Pay
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl text-obsidian mt-1">
                        Elige tu método de pago
                      </h3>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        {
                          id: "card" as const,
                          label: "Tarjeta Crédito / Débito",
                          sub: "Visa · MC · Amex",
                          icon: CreditCard,
                        },
                        {
                          id: "pse" as const,
                          label: "PSE Colombia",
                          sub: "Débito bancario",
                          icon: Building2,
                        },
                        {
                          id: "nequi" as const,
                          label: "Nequi Push",
                          sub: "Notificación móvil",
                          icon: Smartphone,
                        },
                      ].map((tab) => {
                        const Icon = tab.icon;
                        const active = paymentTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setPaymentTab(tab.id);
                              setPaymentError(null);
                            }}
                            className={`rounded-2xl p-3.5 border-2 text-left transition-all cursor-pointer ${
                              active
                                ? "border-emerald-deep bg-white shadow-md"
                                : "border-obsidian/10 bg-white/60 hover:border-obsidian/25"
                            }`}
                          >
                            <Icon
                              className={`w-5 h-5 mb-2 ${
                                active ? "text-emerald-deep" : "text-ink-muted"
                              }`}
                            />
                            <span className="block text-xs sm:text-sm font-semibold text-obsidian leading-tight">
                              {tab.label}
                            </span>
                            <span className="hidden sm:block text-[11px] text-ink-muted mt-0.5">
                              {tab.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {paymentError && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-red-900"
                      >
                        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold">
                              {paymentError.title}
                            </span>
                            <span className="font-mono text-[10px] bg-red-100 border border-red-200 px-2 py-0.5 rounded">
                              {paymentError.code}
                            </span>
                          </div>
                          <p className="text-red-800/90 leading-relaxed">
                            {paymentError.message}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* TAB A: CARD */}
                    {paymentTab === "card" && (
                      <form onSubmit={handleCardSubmit} className="space-y-6">
                        <InteractiveCardPreview
                          number={cardNumber}
                          holder={cardHolder}
                          expiry={cardExpiry}
                          cvv={cardCvv}
                          brand={cardBrand}
                          flipped={cardFlipped}
                        />

                        <div className="rounded-2xl bg-obsidian/[0.03] border border-obsidian/10 p-4 space-y-2.5">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-deep">
                            <Info className="w-3.5 h-3.5" />
                            Tarjetas de prueba (1 clic para simular escenarios reales)
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {TEST_CARDS.map((preset) => (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => {
                                  setCardNumber(preset.number);
                                  setCardExpiry(preset.expiry);
                                  setCardCvv(preset.cvv);
                                  setCardHolder(preset.holder);
                                  setPaymentError(null);
                                }}
                                className="text-left rounded-xl bg-white hover:bg-emerald-deep/5 border border-obsidian/10 hover:border-emerald-deep/35 px-3 py-2.5 transition-all cursor-pointer"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-obsidian">
                                    {preset.label}
                                  </span>
                                  <span
                                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                                      preset.scenario === "approved"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : preset.scenario === "3ds"
                                        ? "bg-amber-100 text-amber-900"
                                        : "bg-red-100 text-red-800"
                                    }`}
                                  >
                                    {preset.badge}
                                  </span>
                                </div>
                                <p className="text-[11px] text-ink-muted mt-0.5">
                                  {preset.description}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="sm:col-span-2">
                            <div className="flex items-center justify-between mb-1.5">
                              <label className="text-xs font-medium text-obsidian">
                                Número de tarjeta *
                              </label>
                              {cleanCardDigits.length >= 13 && (
                                <span
                                  className={`text-[11px] font-mono font-semibold ${
                                    isCardNumberValid
                                      ? "text-emerald-700"
                                      : "text-red-600"
                                  }`}
                                >
                                  {isCardNumberValid
                                    ? "✓ Luhn válido"
                                    : "✗ Dígito de control inválido"}
                                </span>
                              )}
                            </div>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={cardNumber}
                              onFocus={() => setCardFlipped(false)}
                              onChange={(e) =>
                                setCardNumber(formatCardNumber(e.target.value))
                              }
                              placeholder="4532 8910 2456 7894"
                              className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm font-mono focus:border-emerald-deep focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-medium text-obsidian mb-1.5">
                              Nombre impreso en la tarjeta *
                            </label>
                            <input
                              type="text"
                              value={cardHolder}
                              onFocus={() => setCardFlipped(false)}
                              onChange={(e) =>
                                setCardHolder(e.target.value.toUpperCase())
                              }
                              placeholder="CAMILA RESTREPO GOMEZ"
                              className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm font-mono uppercase focus:border-emerald-deep focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-obsidian mb-1.5">
                              Fecha de vencimiento *
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={cardExpiry}
                              onFocus={() => setCardFlipped(false)}
                              onChange={(e) =>
                                setCardExpiry(formatExpiry(e.target.value))
                              }
                              placeholder="MM/AA"
                              className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm font-mono focus:border-emerald-deep focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-obsidian mb-1.5">
                              CVV / CVC ({expectedCvvLen} dígitos) *
                            </label>
                            <input
                              type="password"
                              inputMode="numeric"
                              maxLength={expectedCvvLen}
                              value={cardCvv}
                              onFocus={() => setCardFlipped(true)}
                              onBlur={() => setCardFlipped(false)}
                              onChange={(e) =>
                                setCardCvv(
                                  digitsOnly(e.target.value).slice(
                                    0,
                                    expectedCvvLen
                                  )
                                )
                              }
                              placeholder={cardBrand === "amex" ? "8431" : "482"}
                              className="w-full rounded-xl bg-white border border-obsidian/15 px-4 py-3 text-sm font-mono focus:border-emerald-deep focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-medium text-obsidian mb-1.5">
                              Número de cuotas (Colombia)
                            </label>
                            <div className="grid grid-cols-5 gap-2">
                              {[1, 3, 6, 12, 24].map((q) => (
                                <button
                                  key={q}
                                  type="button"
                                  onClick={() => setInstallments(q)}
                                  className={`rounded-xl py-2.5 text-center border transition-all cursor-pointer ${
                                    installments === q
                                      ? "border-emerald-deep bg-emerald-deep text-white font-semibold"
                                      : "border-obsidian/15 bg-white text-obsidian hover:border-obsidian/35"
                                  }`}
                                >
                                  <span className="block font-mono text-sm">
                                    {q}x
                                  </span>
                                  <span className="block text-[9px] opacity-75">
                                    {q === 1 ? "Sin int." : "cuotas"}
                                  </span>
                                </button>
                              ))}
                            </div>
                            <p className="text-xs text-ink-muted mt-2 font-mono">
                              Valor aproximado por cuota:{" "}
                              <span className="text-obsidian font-semibold">
                                {formatMoney(
                                  Math.round(invoice.totalCOP / installments),
                                  currency
                                )}
                              </span>{" "}
                              ({installments}{" "}
                              {installments === 1 ? "pago único" : "cuotas mensuales"})
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-obsidian hover:bg-obsidian/5 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Volver
                          </button>

                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-deep hover:bg-emerald-soft text-canvas font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 shadow-xl shadow-emerald-deep/20 transition-all cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5 text-gold" />
                            Pagar {formatMoney(invoice.totalCOP, currency)}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* TAB B: PSE COLOMBIA */}
                    {paymentTab === "pse" && (
                      <form onSubmit={handleStartPse} className="space-y-5">
                        <div className="rounded-2xl bg-white border border-obsidian/10 p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-semibold text-sm text-obsidian">
                                ACH Colombia · Pagos Seguros en Línea (PSE)
                              </span>
                              <p className="text-xs text-ink-muted">
                                Débito directo desde tu cuenta de ahorros o corriente
                              </p>
                            </div>
                            <span className="rounded-lg bg-[#003876] text-white font-mono text-xs font-bold px-3 py-1.5">
                              PSE
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            {(["natural", "juridica"] as const).map((pt) => (
                              <button
                                key={pt}
                                type="button"
                                onClick={() => setPsePersonType(pt)}
                                className={`rounded-xl py-2.5 text-xs font-semibold border transition-all cursor-pointer ${
                                  psePersonType === pt
                                    ? "border-emerald-deep bg-emerald-deep/8 text-emerald-deep"
                                    : "border-obsidian/15 text-ink-muted"
                                }`}
                              >
                                {pt === "natural"
                                  ? "Persona Natural"
                                  : "Persona Jurídica (NIT)"}
                              </button>
                            ))}
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-obsidian mb-2">
                              Selecciona tu entidad financiera en Colombia
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {COLOMBIAN_BANKS.map((bank) => {
                                const active = pseBankId === bank.id;
                                return (
                                  <button
                                    key={bank.id}
                                    type="button"
                                    onClick={() => setPseBankId(bank.id)}
                                    className={`rounded-xl p-3 border text-left transition-all cursor-pointer ${
                                      active
                                        ? "border-emerald-deep bg-emerald-deep/5 ring-1 ring-emerald-deep"
                                        : "border-obsidian/12 bg-canvas/40 hover:border-obsidian/30"
                                    }`}
                                  >
                                    <span
                                      className="block w-3 h-3 rounded-full mb-2"
                                      style={{ backgroundColor: bank.accent }}
                                    />
                                    <span className="block text-xs font-semibold text-obsidian leading-tight">
                                      {bank.name}
                                    </span>
                                    <span className="block font-mono text-[10px] text-ink-muted mt-0.5">
                                      Cód. {bank.code}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-obsidian hover:bg-obsidian/5 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Volver
                          </button>

                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-full bg-[#003876] hover:bg-[#002855] text-white font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 shadow-lg transition-all cursor-pointer"
                          >
                            Continuar al portal de {selectedBank.name}
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </form>
                    )}

                    {/* TAB C: NEQUI PUSH */}
                    {paymentTab === "nequi" && (
                      <form onSubmit={handleStartNequi} className="space-y-5">
                        <div className="rounded-2xl bg-white border border-obsidian/10 p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-semibold text-sm text-obsidian">
                                Pago instantáneo con Nequi Push
                              </span>
                              <p className="text-xs text-ink-muted">
                                Recibirás una notificación en tu app Nequi para confirmar
                              </p>
                            </div>
                            <span className="rounded-lg bg-[#200020] text-[#DA0081] font-mono text-xs font-bold px-3 py-1.5">
                              NEQUI
                            </span>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-obsidian mb-1.5">
                              Número celular registrado en Nequi (Colombia)
                            </label>
                            <div className="flex items-center rounded-xl border border-obsidian/15 bg-canvas/30 overflow-hidden">
                              <span className="px-3.5 py-3 bg-obsidian/5 text-xs font-mono font-semibold text-obsidian border-r border-obsidian/10">
                                🇨🇴 +57
                              </span>
                              <input
                                type="tel"
                                value={nequiPhone}
                                onChange={(e) => setNequiPhone(e.target.value)}
                                placeholder="314 804 0005"
                                className="flex-1 px-4 py-3 text-sm font-mono bg-transparent focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/20 px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-obsidian hover:bg-obsidian/5 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Volver
                          </button>

                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-full bg-[#DA0081] hover:bg-[#b8006d] text-white font-semibold text-xs uppercase tracking-[0.18em] px-7 py-4 shadow-lg transition-all cursor-pointer"
                          >
                            <Smartphone className="w-4 h-4" />
                            Enviar cobro Push ({formatMoney(invoice.totalCOP, currency)})
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* STEP 4: OFFICIAL DIGITAL CONFIRMATION VOUCHER */}
                {step === 4 && completedBooking && (
                  <div
                    id="booking-voucher-printable"
                    className="max-w-3xl mx-auto space-y-6"
                  >
                    <div className="text-center space-y-3">
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 18 }}
                        className="w-16 h-16 rounded-full bg-emerald-deep text-gold mx-auto flex items-center justify-center shadow-xl"
                      >
                        <CheckCircle2 className="w-9 h-9" />
                      </motion.div>
                      <span className="inline-block text-[11px] font-mono uppercase tracking-[0.26em] text-emerald-deep font-semibold">
                        Voucher Oficial D&apos;Tours · Transacción Aprobada
                      </span>
                      <h3 className="font-display text-4xl sm:text-5xl text-obsidian">
                        ¡Feliz viaje a {completedBooking.hotelCity.split(",")[0]}!
                      </h3>
                      <p className="text-sm text-ink-muted">
                        D&apos;Tours Hoteles &amp; Turismo (RNT{" "}
                        {DTOURS_BRAND.rntCodes.join(" · ")}) ha emitido tu
                        voucher digital. También está disponible en{" "}
                        <span className="font-semibold text-obsidian">
                          Mis Reservas
                        </span>
                        .
                      </p>
                    </div>

                    <div className="rounded-[1.75rem] bg-white border border-obsidian/12 overflow-hidden shadow-xl">
                      <div className="bg-obsidian text-canvas p-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.26em] text-gold block">
                            Localizador D&apos;Tours
                          </span>
                          <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wider">
                            {completedBooking.bookingCode}
                          </span>
                        </div>
                        <div className="text-right font-mono text-xs text-canvas/75">
                          <span className="block">
                            Autorización: #{completedBooking.authCode}
                          </span>
                          {completedBooking.cusCode && (
                            <span className="block text-gold">
                              {completedBooking.cusCode}
                            </span>
                          )}
                          <span className="block">{completedBooking.createdAt}</span>
                        </div>
                      </div>

                      <div className="p-6 space-y-6">
                        <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between border-b border-obsidian/10 pb-6">
                          <div className="flex items-center gap-4">
                            <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                              <Image
                                src={completedBooking.hotelImage}
                                alt={completedBooking.hotelName}
                                fill
                                sizes="80px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-semibold">
                                {completedBooking.hotelCity} ·{" "}
                                {completedBooking.planMode === "todo_incluido"
                                  ? "Plan Todo Incluido"
                                  : "Solo Hotel"}
                              </span>
                              <h4 className="font-display text-2xl text-obsidian leading-tight">
                                {completedBooking.hotelName}
                              </h4>
                              <p className="text-xs text-ink-muted mt-0.5">
                                {completedBooking.roomName}
                              </p>
                            </div>
                          </div>

                          <DeterministicQRCode seed={completedBooking.bookingCode} />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                          <div>
                            <span className="text-ink-muted block uppercase tracking-wider text-[10px]">
                              Check-in
                            </span>
                            <span className="font-mono font-semibold text-obsidian text-sm">
                              {completedBooking.checkIn}
                            </span>
                            <span className="block text-ink-muted">15:00 h</span>
                          </div>
                          <div>
                            <span className="text-ink-muted block uppercase tracking-wider text-[10px]">
                              Check-out
                            </span>
                            <span className="font-mono font-semibold text-obsidian text-sm">
                              {completedBooking.checkOut}
                            </span>
                            <span className="block text-ink-muted">12:00 h</span>
                          </div>
                          <div>
                            <span className="text-ink-muted block uppercase tracking-wider text-[10px]">
                              Viajero titular
                            </span>
                            <span className="font-semibold text-obsidian text-sm block truncate">
                              {completedBooking.guestName}
                            </span>
                            <span className="block font-mono text-ink-muted">
                              {completedBooking.guestDocType}{" "}
                              {completedBooking.guestDocNumber}
                            </span>
                          </div>
                          <div>
                            <span className="text-ink-muted block uppercase tracking-wider text-[10px]">
                              Medio de pago
                            </span>
                            <span className="font-semibold text-obsidian text-sm block">
                              {completedBooking.paymentMethodLabel}
                            </span>
                            <span className="block text-ink-muted">
                              {completedBooking.installments === 1
                                ? "Pago único"
                                : `${completedBooking.installments} cuotas`}
                            </span>
                          </div>
                        </div>

                        {completedBooking.addons.length > 0 && (
                          <div className="rounded-xl bg-canvas p-4 text-xs">
                            <span className="uppercase tracking-[0.18em] text-[10px] text-ink-muted font-semibold block mb-1.5">
                              Excursiones y traslados D&apos;Tours incluidos
                            </span>
                            <ul className="space-y-1 text-obsidian">
                              {completedBooking.addons.map((a) => (
                                <li key={a} className="flex items-center gap-2">
                                  <Check className="w-3.5 h-3.5 text-emerald-deep" />
                                  {a}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="rounded-xl bg-obsidian/[0.04] border border-obsidian/8 px-4 py-3 text-[11px] text-ink-muted flex flex-wrap items-center justify-between gap-2">
                          <span>
                            Asistencia WhatsApp D&apos;Tours:{" "}
                            <strong className="text-obsidian font-mono">
                              {DTOURS_BRAND.whatsappPrimary}
                            </strong>{" "}
                            /{" "}
                            <strong className="text-obsidian font-mono">
                              {DTOURS_BRAND.whatsappSecondary}
                            </strong>
                          </span>
                          <span className="font-mono text-emerald-deep font-semibold">
                            RNT {DTOURS_BRAND.rntCodes.join(" · ")}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-obsidian/10">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted block">
                              Total pagado (Simulación)
                            </span>
                            <span className="font-mono text-2xl font-bold text-emerald-deep">
                              {formatMoney(completedBooking.totalCOP, currency)}
                            </span>
                            {completedBooking.isForeignExempt && (
                              <span className="block text-[11px] text-emerald-700">
                                Exento de IVA turístico (Art. 481 E.T.)
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                            <button
                              type="button"
                              onClick={() => window.print()}
                              className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 hover:border-obsidian px-5 py-3 text-xs uppercase tracking-[0.15em] font-semibold text-obsidian cursor-pointer"
                            >
                              <Printer className="w-4 h-4" />
                              Imprimir / PDF
                            </button>
                            <button
                              type="button"
                              onClick={onClose}
                              className="rounded-full bg-obsidian hover:bg-emerald-deep text-canvas px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                            >
                              Seguir explorando
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT ORDER SUMMARY SIDEBAR */}
              {step !== 4 && (
                <aside className="lg:col-span-5 xl:col-span-4 bg-obsidian text-canvas p-5 sm:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
                  <div className="space-y-5">
                    <div className="flex items-center gap-3.5 pb-5 border-b border-white/10">
                      <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                        <Image
                          src={hotel.heroImage}
                          alt={hotel.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-gold block">
                          {hotel.city}
                        </span>
                        <h4 className="font-display text-2xl leading-tight truncate">
                          {hotel.name}
                        </h4>
                        <p className="text-xs text-canvas/70 truncate mt-0.5">
                          {room.name} ·{" "}
                          <span className="text-gold">
                            {planMode === "todo_incluido"
                              ? "Todo Incluido"
                              : "Solo Hotel"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50">
                          Llegada
                        </span>
                        <span className="font-mono text-canvas font-medium mt-0.5 block">
                          {checkIn}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-white/50">
                          Salida ({nights}n)
                        </span>
                        <span className="font-mono text-canvas font-medium mt-0.5 block">
                          {checkOut}
                        </span>
                      </div>
                    </div>

                    {/* Promo Code Input */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold">
                        <Tag className="w-3 h-3" />
                        Cupón promocional D&apos;Tours
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="DTOURS15"
                          className="flex-1 rounded-xl bg-white/[0.07] border border-white/15 px-3.5 py-2 text-xs font-mono uppercase text-canvas placeholder:text-white/35 focus:border-gold focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyPromo()}
                          className="rounded-xl bg-gold hover:bg-[#e9b859] text-obsidian font-semibold text-xs px-4 py-2 cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.keys(PROMO_CODES).map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => handleApplyPromo(code)}
                            className="text-[10px] font-mono rounded-full border border-white/15 bg-white/5 hover:border-gold text-canvas/75 hover:text-gold px-2.5 py-0.5 transition-colors cursor-pointer"
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                      {promoError && (
                        <p className="text-[11px] text-red-400">{promoError}</p>
                      )}
                      {invoice.appliedPromoCode && (
                        <p className="text-[11px] text-emerald-300">
                          ✓ Cupón {invoice.appliedPromoCode} aplicado
                        </p>
                      )}
                    </div>

                    {/* Itemized Breakdown */}
                    <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs">
                      <div className="flex justify-between text-canvas/80">
                        <span>
                          Alojamiento ({nights}{" "}
                          {nights === 1 ? "noche" : "noches"})
                        </span>
                        <span className="font-mono">
                          {formatMoney(invoice.roomSubtotalCOP, currency)}
                        </span>
                      </div>

                      {invoice.allInclusiveSubtotalCOP > 0 && (
                        <div className="flex justify-between text-gold">
                          <span>
                            Plan Todo Incluido ({guests} pers. × {nights}n)
                          </span>
                          <span className="font-mono">
                            +{formatMoney(invoice.allInclusiveSubtotalCOP, currency)}
                          </span>
                        </div>
                      )}

                      {invoice.addonsSubtotalCOP > 0 && (
                        <div className="flex justify-between text-canvas/80">
                          <span>Excursiones y traslados ({selectedAddons.length})</span>
                          <span className="font-mono">
                            {formatMoney(invoice.addonsSubtotalCOP, currency)}
                          </span>
                        </div>
                      )}

                      {invoice.promoDiscountCOP > 0 && (
                        <div className="flex justify-between text-emerald-300">
                          <span>Descuento {invoice.appliedPromoCode}</span>
                          <span className="font-mono">
                            -{formatMoney(invoice.promoDiscountCOP, currency)}
                          </span>
                        </div>
                      )}

                      <div className="flex justify-between text-canvas/80">
                        <span>
                          IVA Turismo Colombia (
                          {isForeignExempt ? "0% Exento" : "19%"})
                        </span>
                        <span className="font-mono">
                          {formatMoney(invoice.ivaAmountCOP, currency)}
                        </span>
                      </div>

                      <div className="flex justify-between text-canvas/80">
                        <span>Asistencia al viajero D&apos;Tours ({guests} pers.)</span>
                        <span className="font-mono">
                          {formatMoney(invoice.assistanceFeeCOP, currency)}
                        </span>
                      </div>

                      <div className="pt-4 mt-3 border-t border-white/15 flex items-baseline justify-between">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.22em] text-gold">
                            Total a pagar
                          </span>
                          <span className="text-[11px] text-white/50 font-mono">
                            ≈{" "}
                            {formatMoney(
                              invoice.totalCOP,
                              currency === "COP" ? "USD" : "COP"
                            )}
                          </span>
                        </div>
                        <span className="font-mono text-2xl font-bold text-canvas">
                          {formatMoney(invoice.totalCOP, currency)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 text-[11px] text-canvas/72">
                    <div className="flex items-center gap-2 text-gold font-medium">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      Respaldo D&apos;Tours · RNT{" "}
                      {DTOURS_BRAND.rntCodes.join(" · ")}
                    </div>
                    <p className="leading-relaxed">
                      Asesoría directa en Medellín y WhatsApp{" "}
                      {DTOURS_BRAND.whatsappPrimary}. Entorno demo sin cargos
                      bancarios reales.
                    </p>
                  </div>
                </aside>
              )}
            </div>

            {/* OVERLAY 1: MULTI-STAGE BANK PROCESSING */}
            <AnimatePresence>
              {processingStage !== null && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[90] bg-obsidian/92 backdrop-blur-xl flex items-center justify-center p-6"
                >
                  <div className="max-w-md w-full rounded-3xl bg-obsidian-elevated border border-white/15 p-8 text-canvas space-y-6 shadow-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold">
                        <RefreshCw className="w-6 h-6 animate-spin" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gold block">
                          D&apos;Tours Pay · Procesando
                        </span>
                        <h4 className="font-display text-2xl">
                          Autorizando tu reserva
                        </h4>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {PROCESSING_STAGES.map((stage, idx) => {
                        const done = processingStage > idx;
                        const active = processingStage === idx;
                        return (
                          <div
                            key={stage}
                            className={`flex items-center gap-3 text-xs transition-opacity ${
                              done || active ? "opacity-100" : "opacity-35"
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                done
                                  ? "bg-emerald-400 text-obsidian"
                                  : active
                                  ? "border-2 border-gold text-gold animate-pulse"
                                  : "border border-white/25"
                              }`}
                            >
                              {done && <Check className="w-3 h-3" />}
                            </span>
                            <span>{stage}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* OVERLAY 2: 3D SECURE 2.2 (OTP CHALLENGE) */}
            <AnimatePresence>
              {show3ds && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[95] bg-obsidian/92 backdrop-blur-xl flex flex-col items-center justify-center p-5 gap-4"
                >
                  <motion.div
                    initial={{ y: -24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="max-w-md w-full rounded-2xl bg-emerald-deep text-canvas border border-gold/40 p-4 shadow-2xl flex items-center justify-between gap-3"
                  >
                    <div className="text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-gold block">
                        SMS Bancario Simulado · Ahora
                      </span>
                      Tu clave dinámica 3D Secure para D&apos;Tours Hoteles &amp;
                      Turismo es{" "}
                      <strong className="font-mono text-base text-gold tracking-widest">
                        {generatedOtp}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpInput(generatedOtp);
                        setOtpError("");
                      }}
                      className="shrink-0 rounded-full bg-gold text-obsidian text-[11px] font-semibold px-3 py-1.5 cursor-pointer"
                    >
                      Autocompletar
                    </button>
                  </motion.div>

                  <form
                    onSubmit={handleConfirm3ds}
                    className="max-w-md w-full rounded-3xl bg-white text-obsidian p-7 shadow-2xl space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-obsidian/10 pb-4">
                      <div className="flex items-center gap-2.5">
                        <KeyRound className="w-5 h-5 text-emerald-deep" />
                        <div>
                          <span className="block font-bold text-sm">
                            Verificación 3D Secure 2.2
                          </span>
                          <span className="block text-[11px] text-ink-muted">
                            Mastercard ID Check™ · Banco Emisor Colombia
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] bg-obsidian/5 px-2 py-1 rounded">
                        ACS-CO
                      </span>
                    </div>

                    <div className="rounded-xl bg-canvas p-3.5 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-ink-muted">Comercio:</span>
                        <span className="font-semibold">
                          {DTOURS_BRAND.legalName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">Monto:</span>
                        <span className="font-mono font-bold">
                          {formatMoney(invoice.totalCOP, currency)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">Tarjeta:</span>
                        <span className="font-mono">
                          •••• {cleanCardDigits.slice(-4)}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        Ingresa la clave dinámica de 6 dígitos
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otpInput}
                        onChange={(e) => setOtpInput(digitsOnly(e.target.value))}
                        placeholder="000000"
                        className="w-full text-center font-mono text-2xl tracking-[0.45em] rounded-xl border-2 border-obsidian/20 focus:border-emerald-deep py-3 focus:outline-none"
                      />
                      {otpError && (
                        <p className="text-xs text-red-600 mt-1.5">{otpError}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setShow3ds(false);
                          setPaymentError({
                            code: "3DS-ABORTED",
                            title: "Autenticación 3D Secure cancelada",
                            message:
                              "No se completó la verificación OTP con el banco emisor.",
                          });
                        }}
                        className="flex-1 rounded-full border border-obsidian/20 py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 rounded-full bg-emerald-deep text-white py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Validar y Pagar
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* OVERLAY 3: SIMULATED PSE COLOMBIAN BANK PORTAL */}
            <AnimatePresence>
              {showPsePortal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[95] bg-obsidian/92 backdrop-blur-xl flex items-center justify-center p-5"
                >
                  <div className="max-w-md w-full rounded-3xl bg-white text-obsidian overflow-hidden shadow-2xl">
                    <div
                      className="p-5 text-white flex items-center justify-between"
                      style={{
                        backgroundColor:
                          selectedBank.id === "bancolombia"
                            ? "#1a1a1a"
                            : selectedBank.accent,
                      }}
                    >
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-80 block">
                          Sucursal Virtual PSE (Simulador)
                        </span>
                        <h4 className="font-bold text-lg">{selectedBank.name}</h4>
                      </div>
                      <span className="font-mono text-xs bg-white/20 px-2.5 py-1 rounded">
                        ACH-PSE
                      </span>
                    </div>

                    <div className="p-6 space-y-5">
                      <div className="rounded-2xl bg-canvas p-4 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-ink-muted">Referencia CUS:</span>
                          <span className="font-mono font-bold text-obsidian">
                            {pendingCus}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-muted">Beneficiario:</span>
                          <span className="font-semibold">
                            {DTOURS_BRAND.legalName}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-muted">Titular:</span>
                          <span className="font-semibold">{guestName}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-obsidian/10">
                          <span className="text-ink-muted">Valor a debitar:</span>
                          <span className="font-mono font-bold text-base text-emerald-deep">
                            {formatMoney(invoice.totalCOP, currency)}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-ink-muted leading-relaxed">
                        Confirma el débito bancario simulado desde tu cuenta en{" "}
                        <strong>{selectedBank.name}</strong> para regresar
                        automáticamente a D&apos;Tours Hoteles &amp; Turismo.
                      </p>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={handleCancelPse}
                          className="flex-1 rounded-full border border-obsidian/20 py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={handleApprovePse}
                          className="flex-1 rounded-full bg-emerald-deep text-white py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Autorizar débito
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* OVERLAY 4: SIMULATED NEQUI PUSH NOTIFICATION */}
            <AnimatePresence>
              {showNequiWait && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[95] bg-obsidian/92 backdrop-blur-xl flex items-center justify-center p-5"
                >
                  <div className="max-w-md w-full rounded-3xl bg-[#200020] text-white border border-[#DA0081]/40 p-7 shadow-2xl space-y-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#DA0081] mx-auto flex items-center justify-center shadow-lg">
                      <Smartphone className="w-7 h-7 text-white" />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#ff79c6]">
                        Notificación Push enviada · +57 {nequiPhone}
                      </span>
                      <h4 className="font-display text-3xl">
                        Acepta el cobro en tu Nequi
                      </h4>
                      <p className="text-xs text-white/75 leading-relaxed">
                        D&apos;Tours Hoteles &amp; Turismo te envió una solicitud
                        por{" "}
                        <strong className="font-mono text-white">
                          {formatMoney(invoice.totalCOP, currency)}
                        </strong>
                        .
                      </p>
                    </div>

                    <div className="font-mono text-3xl tracking-widest text-[#ff79c6]">
                      0{Math.floor(nequiSeconds / 60)}:
                      {String(nequiSeconds % 60).padStart(2, "0")}
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 text-left text-xs space-y-2 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-white/60 block">
                        Simulador de tu celular Nequi
                      </span>
                      <p className="text-white/90">
                        “¿Deseas aprobar el pago de{" "}
                        {formatMoney(invoice.totalCOP, currency)} a D&apos;Tours
                        Hoteles &amp; Turismo?”
                      </p>
                      <div className="flex gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={handleDeclineNequi}
                          className="flex-1 rounded-full bg-white/10 hover:bg-white/20 py-2.5 text-xs font-semibold cursor-pointer"
                        >
                          Rechazar
                        </button>
                        <button
                          type="button"
                          onClick={handleApproveNequi}
                          className="flex-1 rounded-full bg-[#DA0081] hover:bg-[#eb1c95] py-2.5 text-xs font-semibold cursor-pointer"
                        >
                          Aceptar en Nequi
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
