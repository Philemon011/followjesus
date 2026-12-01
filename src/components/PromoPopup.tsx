"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PROMO, PROMO_DISCOUNT, formatFcfa } from "@/lib/promo";
import { useCountdown } from "@/lib/useCountdown";
import { CountdownBoxes } from "./Countdown";

const STORAGE_KEY = "follow-jesus-promo-popup-seen";
const DELAY_MS = 5000;

export function PromoPopup() {
  const pathname = usePathname();
  const { ready, expired } = useCountdown(PROMO.endsAt);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const blocked = pathname.startsWith("/panier") || pathname.startsWith("/commande");
  const eligible = ready && !expired && !blocked;

  useEffect(() => {
    if (!eligible) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {}
    const t = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(t);
  }, [eligible]);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-title"
            initial={{ opacity: 0, y: 28, scale: 0.96, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg max-h-[calc(100vh-2rem)] overflow-x-hidden overflow-y-auto bg-ink text-white border border-white/10"
          >
            <span
              aria-hidden="true"
              className="absolute -right-4 -top-8 font-display font-black text-[9rem] leading-none text-white/[0.05] select-none pointer-events-none"
            >
              −{PROMO_DISCOUNT}%
            </span>

            <button
              ref={closeRef}
              onClick={close}
              aria-label="Fermer"
              className="absolute right-3 top-3 z-10 h-10 w-10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="relative px-5 sm:px-8 py-12 text-center">
              <p className="font-signature text-scarlet text-lg mb-3">
                Offre de prélancement
              </p>
              <h2
                id="promo-title"
                className="font-display font-black text-3xl sm:text-4xl leading-[1] tracking-tight mb-6"
              >
                −{PROMO_DISCOUNT} % SUR NOS T-SHIRTS
              </h2>

              <div className="flex items-baseline justify-center flex-wrap gap-3 mb-8">
                <span className="font-display font-black text-4xl sm:text-5xl">
                  {formatFcfa(PROMO.price)}
                </span>
                <span className="font-body text-base text-white/40 line-through">
                  {formatFcfa(PROMO.regularPrice)}
                </span>
              </div>

              <p className="font-body text-xs text-white/50 mb-4">
                L&apos;offre se termine dans
              </p>
              <div className="flex justify-center mb-8">
                <CountdownBoxes size="sm" boxClassName="bg-scarlet text-white border-transparent" />
              </div>

              <Link
                href="/boutique"
                onClick={close}
                className="block h-14 leading-[3.5rem] bg-white text-ink font-body text-sm font-medium hover:bg-scarlet hover:text-white transition-colors"
              >
                Profiter de l&apos;offre
              </Link>

              <p className="font-body text-[11px] text-white/40 mt-4">
                Jusqu&apos;au {PROMO.endLabel}. Commande finalisée sur WhatsApp.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}