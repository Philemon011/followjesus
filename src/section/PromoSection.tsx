"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedText, headlineContainer } from "@/components/AnimatedText";
import { CountdownBoxes } from "@/components/Countdown";
import { PROMO, PROMO_DISCOUNT, formatFcfa } from "@/lib/promo";
import { useCountdown } from "@/lib/useCountdown";

export function PromoSection() {
  const { expired } = useCountdown(PROMO.endsAt);
  if (expired) return null;

  return (
    <section className="relative overflow-hidden bg-scarlet text-white px-6 md:px-12 py-20 md:py-32">
      <span
        aria-hidden="true"
        className="absolute -right-6 md:right-4 top-1/2 -translate-y-1/2 font-display font-black text-white/[0.08] text-[40vw] md:text-[26rem] leading-none whitespace-nowrap select-none pointer-events-none"
      >
        −{PROMO_DISCOUNT}%
      </span>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-signature text-white/80 text-xl mb-5"
          >
            Offre de prélancement
          </motion.p>

          <motion.h2
            variants={headlineContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="font-display font-black text-4xl sm:text-5xl md:text-7xl leading-[0.98] tracking-tight mb-6"
          >
            <AnimatedText text={`−${PROMO_DISCOUNT} % JUSQU'À`} />
            <br />
            <AnimatedText text="SAMEDI." />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-white/85 max-w-md leading-relaxed mb-8"
          >
            Pour le lancement de Follow Jesus, nos t-shirts sont à{" "}
            {formatFcfa(PROMO.price)} au lieu de {formatFcfa(PROMO.regularPrice)}.
            Après le {PROMO.endLabel}, le prix revient à la normale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/boutique"
              className="inline-flex items-center gap-3 bg-ink text-white px-10 py-5 font-body text-sm hover:bg-white hover:text-ink transition-colors"
            >
              Profiter de l&apos;offre <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start lg:items-center gap-10"
        >
          <div className="flex items-baseline flex-wrap gap-x-4 gap-y-1">
            <span className="font-display font-black text-5xl md:text-7xl tracking-tight">
              {formatFcfa(PROMO.price)}
            </span>
            <span className="font-body text-lg md:text-xl text-white/60 line-through">
              {formatFcfa(PROMO.regularPrice)}
            </span>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-wide text-white/70 mb-4">
              Il reste
            </p>
            <CountdownBoxes />
          </div>
        </motion.div>
      </div>
    </section>
  );
}