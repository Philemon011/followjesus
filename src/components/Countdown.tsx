"use client";

import { AnimatePresence, motion } from "framer-motion";
import { PROMO } from "@/lib/promo";
import { useCountdown } from "@/lib/useCountdown";

const pad = (n: number) => String(n).padStart(2, "0");

function Unit({
  value,
  label,
  boxClassName,
}: {
  value: string;
  label: string;
  boxClassName: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative h-16 w-12 sm:h-20 sm:w-20 md:h-28 md:w-28 overflow-hidden border flex items-center justify-center ${boxClassName}`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: "60%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-60%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute font-display font-black tabular-nums text-3xl sm:text-4xl md:text-6xl"
          >
            {value}
          </motion.span>
        </AnimatePresence>
        <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
      </div>
      <span className="mt-2 font-body text-[10px] md:text-xs uppercase tracking-wide opacity-70">
        {label}
      </span>
    </div>
  );
}

export function CountdownBoxes({
  boxClassName = "bg-ink text-white border-white/10",
}: {
  boxClassName?: string;
}) {
  const { ready, days, hours, minutes, seconds } = useCountdown(PROMO.endsAt);

  const units = [
    { label: "Jours", value: ready ? pad(days) : "--" },
    { label: "Heures", value: ready ? pad(hours) : "--" },
    { label: "Minutes", value: ready ? pad(minutes) : "--" },
    { label: "Secondes", value: ready ? pad(seconds) : "--" },
  ];

  return (
    <div
      role="timer"
      aria-label="Temps restant avant la fin de la promotion"
      className="flex items-start gap-2 sm:gap-3 md:gap-4"
    >
      {units.map((u, i) => (
        <div key={u.label} className="flex items-start gap-2 sm:gap-3 md:gap-4">
          <Unit value={u.value} label={u.label} boxClassName={boxClassName} />
          {i < units.length - 1 && (
            <span className="hidden sm:flex h-20 md:h-28 items-center font-display font-black text-2xl md:text-4xl opacity-40">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function CompactCountdown() {
  const { ready, days, hours, minutes, seconds } = useCountdown(PROMO.endsAt);

  if (!ready) return <span className="tabular-nums">--j --h --m --s</span>;

  return (
    <span className="tabular-nums">
      {pad(days)}j {pad(hours)}h {pad(minutes)}m {pad(seconds)}s
    </span>
  );
}