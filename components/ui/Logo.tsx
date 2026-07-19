import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  const textColor = light ? "#FBF3EE" : "#3A2E2A";
  const accent = "#D4AF37";

  return (
    <svg
      viewBox="0 0 220 60"
      className={cn("h-10 w-auto", className)}
      role="img"
      aria-label="Maman Parfaite Ronelyam"
    >
      <circle cx="20" cy="30" r="16" fill="none" stroke={accent} strokeWidth="1.5" />
      <path
        d="M12 34 L16 22 L20 30 L24 22 L28 34"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="44"
        y="26"
        fontFamily="var(--font-serif), serif"
        fontSize="15"
        fontWeight="600"
        fill={textColor}
        letterSpacing="0.5"
      >
        Maman Parfaite
      </text>
      <text
        x="44"
        y="44"
        fontFamily="var(--font-serif), serif"
        fontSize="15"
        fontWeight="600"
        fill={accent}
        letterSpacing="1"
      >
        Ronelyam
      </text>
    </svg>
  );
}
