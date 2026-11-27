"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  ShieldCheck,
  BriefcaseBusiness,
  CreditCard,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  DTOURS_BRAND,
  SENSORY_STRIP_TOP,
  SENSORY_STRIP_BOTTOM,
} from "@/data/hotels";
import { RevealText } from "@/components/ParallaxPrimitives";

interface SensoryParallaxGalleryProps {
  onOpenGatewayDemo: () => void;
}

export function SensoryParallaxGallery({
  onOpenGatewayDemo,
}: SensoryParallaxGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: stripProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const smoothStrip = useSpring(stripProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  });

  const topX = useTransform(
    smoothStrip,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["4%", "-18%"]
  );
  const bottomX = useTransform(
    smoothStrip,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["-18%", "4%"]
  );

  const { scrollYProgress: curtainProgress } = useScroll({
    target: curtainRef,
    offset: ["start end", "end start"],
  });

  const videoY = useTransform(
    curtainProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["-12%", "12%"]
  );
  const videoScale = useTransform(
    curtainProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1.18, 1.02]
  );

  const pillars = [
    {
      icon: ShieldCheck,
      title: `Respaldo Legal RNT ${DTOURS_BRAND.rntCodes[0]}`,
      desc: `Operación formal acreditada en Colombia (RNT ${DTOURS_BRAND.rntCodes.join(" y ")}) con sede en Medellín y cobertura nacional.`,
    },
    {
      icon: CreditCard,
      title: "D'Tours Pay · Pago Colombiano",
      desc: "Simulación completa con Tarjetas (Luhn + 3D Secure OTP), cuotas en Colombia, PSE con 8 bancos y Nequi Push.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Solo Hotel, Excursiones y Eventos",
      desc: "Reserva desde una escapada solo alojamiento hasta planes todo incluido, excursiones familiares y eventos empresariales.",
    },
    {
      icon: MessageCircle,
      title: "Asesoría Directa por WhatsApp",
      desc: `Acompañamiento humano antes, durante y después de tu viaje en nuestras líneas ${DTOURS_BRAND.whatsappPrimary} y ${DTOURS_BRAND.whatsappSecondary}.`,
    },
  ];

  return (
    <>
      {/* HORIZONTAL COUNTER-SCROLLING PARALLAX GALLERY */}
      <section
        id="experiencias"
        ref={galleryRef}
        className="relative bg-canvas-soft py-24 sm:py-32 overflow-hidden border-t border-obsidian/8"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <RevealText className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-terracotta font-semibold mb-3">
              La Magia de Viajar · Galería Parallax Horizontal
            </p>
            <h2 className="font-display text-4xl sm:text-6xl leading-[1.02] text-obsidian">
              Cada destino pensado para{" "}
              <span className="italic text-emerald-deep font-normal">
                descansar y celebrar.
              </span>
            </h2>
          </RevealText>
          <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
            Desde hoteles de playa en Cartagena, Santa Marta y Coveñas hasta
            fincas cafeteras, escapadas en Antioquia y eventos corporativos con
            D&apos;Tours.
          </p>
        </div>

        {/* Top Horizontal Strip */}
        <motion.div
          style={{ x: topX }}
          className="flex gap-5 sm:gap-6 px-5 mb-5 sm:mb-6 will-change-transform w-max"
        >
          {SENSORY_STRIP_TOP.map((item) => (
            <div
              key={item.label}
              className="relative w-[290px] sm:w-[390px] lg:w-[440px] aspect-[16/10] rounded-3xl overflow-hidden shadow-xl shadow-obsidian/10 shrink-0 group"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="440px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-canvas">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-gold">
                    {item.location}
                  </span>
                  <span className="font-display text-2xl">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Counter-Moving Horizontal Strip */}
        <motion.div
          style={{ x: bottomX }}
          className="flex gap-5 sm:gap-6 px-5 will-change-transform w-max"
        >
          {SENSORY_STRIP_BOTTOM.map((item) => (
            <div
              key={item.label}
              className="relative w-[290px] sm:w-[390px] lg:w-[440px] aspect-[16/10] rounded-3xl overflow-hidden shadow-xl shadow-obsidian/10 shrink-0 group"
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="440px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-canvas">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-gold">
                    {item.location}
                  </span>
                  <span className="font-display text-2xl">{item.label}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* FULL-BLEED CINEMATIC PARALLAX CURTAIN + D'TOURS PAY */}
      <section
        id="garantia"
        ref={curtainRef}
        className="relative bg-obsidian text-canvas overflow-hidden"
      >
        <div className="relative min-h-[76vh] flex items-center py-24 sm:py-32 overflow-hidden">
          <motion.div
            style={{ y: videoY, scale: videoScale }}
            className="absolute inset-0 z-0 will-change-transform"
          >
            <Image
              src="/media/tayrona-sunrise.jpg"
              alt="Amanecer en Santa Marta y Parque Tayrona — D'Tours Hoteles & Turismo"
              fill
              sizes="100vw"
              className="object-cover"
            />
            {!prefersReduced && (
              <motion.div
                animate={{ x: ["-5%", "5%", "-5%"], opacity: [0.24, 0.4, 0.24] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-x-20 inset-y-0 bg-[radial-gradient(ellipse_at_45%_45%,rgba(0,102,255,0.32),transparent_58%),radial-gradient(ellipse_at_70%_35%,rgba(244,184,41,0.25),transparent_55%)] blur-3xl pointer-events-none"
              />
            )}
          </motion.div>

          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-obsidian/84 via-obsidian/68 to-obsidian" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                D&apos;Tours On Line · Simulación Realista de Pasarela
              </span>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-canvas">
                El mundo a tu alcance con{" "}
                <span className="italic text-gold font-normal">
                  reserva inmediata.
                </span>
              </h2>
              <p className="mt-6 text-base sm:text-lg text-canvas/82 max-w-2xl leading-relaxed font-light">
                Experimenta el flujo completo de reservas de{" "}
                <strong className="font-semibold text-canvas">
                  D&apos;Tours Hoteles &amp; Turismo
                </strong>
                : elige Solo Hotel o Plan Todo Incluido, aplica el código{" "}
                <span className="font-mono text-gold bg-gold/10 px-2 py-0.5 rounded">
                  DTOURS15
                </span>{" "}
                y prueba pagos realistas con Tarjeta 3D Secure, PSE o Nequi Push.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenGatewayDemo}
                  className="rounded-full bg-gold hover:bg-[#e9b859] text-obsidian font-semibold text-xs uppercase tracking-[0.2em] px-8 py-4 shadow-2xl shadow-gold/20 transition-all cursor-pointer"
                >
                  Probar D&apos;Tours Pay Ahora
                </button>
                <a
                  href={DTOURS_BRAND.whatsappPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 backdrop-blur-md text-canvas text-xs uppercase tracking-[0.18em] px-6 py-4 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  WhatsApp {DTOURS_BRAND.whatsappPrimary}
                </a>
              </div>
            </div>

            {/* 4 Pillars Grid */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-white/12 bg-obsidian/68 backdrop-blur-xl p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-2xl text-canvas">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-canvas/72 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
