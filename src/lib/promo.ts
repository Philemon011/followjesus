export const PROMO = {
  endsAt: "2026-12-05T23:59:59+01:00",
  endLabel: "samedi 5 décembre 2026",
  price: 5000,
  regularPrice: 10000,
} as const;

export const PROMO_DISCOUNT = Math.round(
  (1 - PROMO.price / PROMO.regularPrice) * 100
); // 50

export function formatFcfa(value: number) {
  return new Intl.NumberFormat("fr-FR").format(value) + " FCFA";
}