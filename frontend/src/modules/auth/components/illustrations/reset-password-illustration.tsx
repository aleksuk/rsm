import type { SVGProps } from "react";

export function ResetPasswordIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1200 1640"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <radialGradient id="glowD" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <pattern id="dotsD" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="var(--illustration-dot)" />
        </pattern>
        <filter id="glowFD" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="1640" fill="var(--illustration-bg)" />
      <rect width="1200" height="1640" fill="url(#dotsD)" />
      <rect width="1200" height="1640" fill="url(#glowD)" />

      {/* orbits */}
      <circle
        cx="600"
        cy="640"
        r="330"
        fill="none"
        stroke="var(--illustration-line)"
        strokeWidth="2.5"
        strokeDasharray="4 18"
      />
      <circle
        cx="600"
        cy="640"
        r="440"
        fill="none"
        stroke="var(--illustration-line)"
        strokeWidth="2"
      />

      {/* unlocked padlock: shackle swung open */}
      <g filter="url(#glowFD)">
        <circle
          cx="600"
          cy="640"
          r="190"
          fill="var(--illustration-card)"
          stroke="var(--color-primary)"
          strokeWidth="4"
        />
      </g>
      {/* open shackle: right leg lifted and rotated outward */}
      <path
        d="M520 485 v-55 a80 80 0 0 1 149 -28"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="26"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* keyhole now lime-filled: access restored */}
      <circle cx="600" cy="608" r="44" fill="var(--color-primary)" />
      <path
        d="M600 640 L578 736 a12 12 0 0 0 12 14 h20 a12 12 0 0 0 12 -14 Z"
        fill="var(--color-primary)"
      />

      {/* sparkles around the opened lock */}
      <g stroke="var(--color-primary)" strokeWidth="5" strokeLinecap="round">
        <path d="M772 452 l0 -34 M755 435 l34 0" opacity="0.9" />
        <path d="M430 430 l0 -24 M418 442 l24 0" opacity="0.5" />
        <path d="M830 700 l0 -20 M820 710 l20 0" opacity="0.4" />
      </g>

      {/* new password field: dots filling in */}
      <g>
        <rect
          x="330"
          y="960"
          width="540"
          height="96"
          rx="48"
          fill="var(--illustration-card)"
          stroke="var(--illustration-line-strong)"
          strokeWidth="2.5"
        />
        <g fill="var(--color-primary)">
          <circle cx="410" cy="1008" r="13" />
          <circle cx="466" cy="1008" r="13" />
          <circle cx="522" cy="1008" r="13" />
          <circle cx="578" cy="1008" r="13" />
          <circle cx="634" cy="1008" r="13" />
        </g>
        <g fill="var(--illustration-line-strong)">
          <circle cx="690" cy="1008" r="13" />
          <circle cx="746" cy="1008" r="13" />
        </g>
        {/* caret */}
        <rect x="778" y="984" width="4" height="48" fill="var(--color-primary)" opacity="0.9" />
      </g>

      {/* strength bar */}
      <rect x="330" y="1092" width="540" height="10" rx="5" fill="var(--illustration-line)" />
      <rect x="330" y="1092" width="386" height="10" rx="5" fill="var(--color-primary)" />

      {/* minimal status */}
      <text
        x="600"
        y="1310"
        fontFamily="DejaVu Sans Mono, monospace"
        fontSize="26"
        textAnchor="middle"
        fill="var(--illustration-muted)"
      >
        new password · <tspan fill="var(--color-primary)">strong</tspan>
      </text>
    </svg>
  );
}
