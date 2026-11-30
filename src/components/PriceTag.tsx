import { formatFcfa } from "@/lib/promo";

export function PriceTag({
  price,
  originalPrice,
  size = "sm",
}: {
  price: number;
  originalPrice?: number;
  size?: "sm" | "lg";
}) {
  const hasPromo = originalPrice !== undefined && originalPrice > price;
  const main = size === "lg" ? "text-2xl md:text-3xl" : "text-sm md:text-base";
  const old = size === "lg" ? "text-base md:text-lg" : "text-xs md:text-sm";

  return (
    <div className="flex items-baseline gap-2 flex-wrap">
      <span className={`font-display font-bold ${main} ${hasPromo ? "text-scarlet" : ""}`}>
        {formatFcfa(price)}
      </span>
      {hasPromo && originalPrice !== undefined && (
        <span className={`font-body line-through text-ink/40 ${old}`}>
          {formatFcfa(originalPrice)}
        </span>
      )}
    </div>
  );
}