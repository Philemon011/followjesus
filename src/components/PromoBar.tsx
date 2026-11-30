"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { PROMO, PROMO_DISCOUNT, formatFcfa } from "@/lib/promo";
import { useCountdown } from "@/lib/useCountdown";
import { CompactCountdown } from "./Countdown";

const STORAGE_KEY = "follow-jesus-promo-bar-dismissed";

export function PromoBar() {
  const { ready, expired, days } = useCountdown(PROMO.endsAt);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") setDismissed(true);
    } catch {}
  }, []);

  const visible = !dismissed && !(ready && expired);

  useEffect(() => {
    document.documentElement.style.setProperty("--promo-h", visible ? "40px" : "0px");
  }, [visible]);

  const close = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  const lastDay = ready && days === 0;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={false}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 inset-x-0 z-[55] h-10 bg-scarlet text-white"
        >
          <div className="relative h-full flex items-center justify-center px-10">
            <Link
              href="/boutique"
              className="flex items-center gap-2 sm:gap-3 md:gap-4 font-body text-[11px] md:text-xs"
            >
              <span className="font-bold uppercase tracking-wide">
                {lastDay ? "Dernier jour" : <>−{PROMO_DISCOUNT} %</>}
              </span>
              <span className="hidden lg:inline">
                Prélancement · T-shirts à {formatFcfa(PROMO.price)} au lieu de{" "}
                {formatFcfa(PROMO.regularPrice)}
              </span>
              <span className="hidden sm:inline text-white/50">|</span>
              <span>
                <span className="hidden sm:inline">Fin dans </span>
                <CompactCountdown />
              </span>
              <span className="hidden xl:inline underline underline-offset-2">
                J&apos;en profite →
              </span>
            </Link>

            <button
              onClick={close}
              aria-label="Fermer la bannière"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center text-white/80 hover:text-white transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}