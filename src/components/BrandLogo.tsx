import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Sancak Orman Ürünleri — Refined vector adaptation of the brand's signature
 * three-pine calligraphic emblem paired with harmonized Forest Green & Walnut Brown typography.
 */
export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  const treePrimary = isLight ? "#52B788" : "#2D6A4F";
  const treeHighlight = isLight ? "#95D5B2" : "#3E8E63";
  const titleColor = isLight ? "text-[#F7F4EF]" : "text-[#1B4332]";
  const subtitleColor = isLight ? "text-[#E2B485]" : "text-[#6D4428]";

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3.5 select-none ${className}`}>
      {/* Refined Three-Pine Calligraphic Emblem */}
      <svg
        width={compact ? 42 : 52}
        height={compact ? 38 : 48}
        viewBox="0 0 110 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={`pineGrad-${variant}`} x1="12" y1="6" x2="88" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={treeHighlight} />
            <stop offset="100%" stopColor={treePrimary} />
          </linearGradient>
        </defs>

        {/* Left Pine Tree */}
        <path
          d="M24 35 L20 93"
          stroke={`url(#pineGrad-${variant})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M24 36 C21 41 18 44 14 46 C19 45 24 44 29 42 C23 48 16 53 10 56 C17 55 24 53 31 50 C22 57 14 63 7 68 C16 66 24 63 32 59"
          stroke={`url(#pineGrad-${variant})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Center Tall Pine Tree */}
        <path
          d="M50 5 L46 95"
          stroke={`url(#pineGrad-${variant})`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M50 6 C47 13 43 18 38 22 C45 20 51 18 57 16 C48 24 40 30 31 34 C41 32 52 29 62 25 C50 35 38 42 26 47 C40 44 54 40 68 35 C52 46 37 54 22 60 C39 56 56 51 74 44"
          stroke={`url(#pineGrad-${variant})`}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Signature Diagonal Connecting Brush Sweep */}
        <path
          d="M15 73 C34 66 53 59 73 51 C68 56 58 61 45 66 C32 71 21 74 15 73 Z"
          fill={`url(#pineGrad-${variant})`}
        />

        {/* Right Pine Tree */}
        <path
          d="M78 44 L74 93"
          stroke={`url(#pineGrad-${variant})`}
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <path
          d="M78 45 C75 50 72 53 68 56 C74 54 79 53 84 51 C77 57 71 61 65 65 C73 63 81 61 88 58 C80 65 73 70 66 74 C75 72 83 70 91 66"
          stroke={`url(#pineGrad-${variant})`}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Harmonized SANCAK + ORMAN ÜRÜNLERİ Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-[0.04em] ${
            compact ? "text-2xl" : "text-[26px] sm:text-[31px]"
          } ${titleColor}`}
          style={{ fontFamily: "var(--font-outfit), sans-serif" }}
        >
          SANCAK
        </span>
        <span
          className={`mt-1 font-bold tracking-[0.21em] uppercase ${
            compact ? "text-[9px]" : "text-[10px] sm:text-[11px]"
          } ${subtitleColor}`}
        >
          ORMAN ÜRÜNLERİ
        </span>
      </span>
    </span>
  );
}
