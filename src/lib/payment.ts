import { PROMO_CODES, type PlanMode } from "@/data/hotels";

export type CurrencyCode = "COP" | "USD";
export type CardBrand = "visa" | "mastercard" | "amex" | "diners" | "unknown";

export const USD_RATE = 4050;

export function formatMoney(amountCOP: number, currency: CurrencyCode): string {
  if (currency === "USD") {
    const usd = Math.round(amountCOP / USD_RATE);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usd);
  }

  const formatted = new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 0,
  }).format(Math.round(amountCOP));
  return `$ ${formatted} COP`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);
  const diff = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Number.isFinite(diff) && diff > 0 ? Math.min(diff, 30) : 1;
}

export interface InvoiceBreakdown {
  nights: number;
  planMode: PlanMode;
  roomSubtotalCOP: number;
  allInclusiveSubtotalCOP: number;
  addonsSubtotalCOP: number;
  promoDiscountCOP: number;
  appliedPromoCode: string | null;
  taxableBaseCOP: number;
  ivaRate: number;
  ivaAmountCOP: number;
  assistanceFeeCOP: number;
  totalCOP: number;
}

export function calculateInvoice(params: {
  roomPricePerNightCOP: number;
  allInclusiveSupplementPerGuestNightCOP: number;
  planMode: PlanMode;
  nights: number;
  addonsTotalCOP: number;
  promoCode: string;
  isForeignExempt: boolean;
  guests: number;
}): InvoiceBreakdown {
  const nights = Math.max(1, params.nights);
  const safeGuests = Math.max(1, params.guests);
  const roomSubtotalCOP = params.roomPricePerNightCOP * nights;
  const allInclusiveSubtotalCOP =
    params.planMode === "todo_incluido"
      ? params.allInclusiveSupplementPerGuestNightCOP * nights * safeGuests
      : 0;
  const addonsSubtotalCOP = params.addonsTotalCOP;

  const cleanCode = params.promoCode.trim().toUpperCase();
  const promo = PROMO_CODES[cleanCode];
  const discountableBase = roomSubtotalCOP + allInclusiveSubtotalCOP;
  const promoDiscountCOP = promo
    ? Math.round((discountableBase * promo.percentOff) / 100)
    : 0;

  const taxableBaseCOP = Math.max(
    0,
    roomSubtotalCOP + allInclusiveSubtotalCOP - promoDiscountCOP + addonsSubtotalCOP
  );
  // Art. 481 Estatuto Tributario de Colombia: turistas extranjeros no residentes exentos de IVA 19% en alojamiento.
  const ivaRate = params.isForeignExempt ? 0 : 0.19;
  const ivaAmountCOP = Math.round(taxableBaseCOP * ivaRate);
  // Seguro hotelero y tarjeta de asistencia al viajero D'Tours
  const assistanceFeeCOP = 18000 * nights * safeGuests;
  const totalCOP = taxableBaseCOP + ivaAmountCOP + assistanceFeeCOP;

  return {
    nights,
    planMode: params.planMode,
    roomSubtotalCOP,
    allInclusiveSubtotalCOP,
    addonsSubtotalCOP,
    promoDiscountCOP,
    appliedPromoCode: promo ? promo.label : null,
    taxableBaseCOP,
    ivaRate,
    ivaAmountCOP,
    assistanceFeeCOP,
    totalCOP,
  };
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function detectCardBrand(cardNumber: string): CardBrand {
  const clean = digitsOnly(cardNumber);
  if (/^4/.test(clean)) return "visa";
  if (/^(5[1-5]|222[1-9]|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)/.test(clean))
    return "mastercard";
  if (/^3[47]/.test(clean)) return "amex";
  if (/^(36|38|30[0-5])/.test(clean)) return "diners";
  return "unknown";
}

export function formatCardNumber(value: string): string {
  const clean = digitsOnly(value).slice(0, 16);
  const brand = detectCardBrand(clean);
  if (brand === "amex") {
    const p1 = clean.slice(0, 4);
    const p2 = clean.slice(4, 10);
    const p3 = clean.slice(10, 15);
    return [p1, p2, p3].filter(Boolean).join(" ");
  }
  return clean.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function formatExpiry(value: string): string {
  const clean = digitsOnly(value).slice(0, 4);
  if (clean.length <= 2) return clean;
  return `${clean.slice(0, 2)}/${clean.slice(2)}`;
}

export function luhnCheck(cardNumber: string): boolean {
  const digits = digitsOnly(cardNumber);
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export function validateExpiry(expiry: string): { valid: boolean; message?: string } {
  const match = expiry.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return { valid: false, message: "Usa el formato MM/AA" };
  const month = parseInt(match[1], 10);
  const year = 2000 + parseInt(match[2], 10);
  if (month < 1 || month > 12) return { valid: false, message: "Mes inválido (01-12)" };

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return { valid: false, message: "Tarjeta vencida" };
  }
  return { valid: true };
}

export function getCardScenario(
  cardNumber: string
): "approved" | "3ds" | "insufficient_funds" | "fraud_declined" {
  const clean = digitsOnly(cardNumber);
  if (clean.endsWith("0002") || clean === "4000000000000002") {
    return "fraud_declined";
  }
  if (clean.endsWith("0005") || clean.startsWith("378282246310005")) {
    return "insufficient_funds";
  }
  if (clean.startsWith("5412") || clean.endsWith("3457")) {
    return "3ds";
  }
  return "approved";
}

export function generateBookingCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `DT-CO-${suffix}`;
}

export function generateAuthCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function generateCusCode(): string {
  return `CUS-${Math.floor(100000000 + Math.random() * 900000000)}`;
}
