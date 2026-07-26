import type { SVGProps } from "react";

export function VerifyEmailIllustration(props: SVGProps<SVGSVGElement>) {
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
        <radialGradient id="glowE" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <pattern id="dotsE" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="var(--illustration-dot)" />
        </pattern>
        <filter id="glowFE" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="1640" fill="var(--illustration-bg)" />
      <rect width="1200" height="1640" fill="url(#dotsE)" />
      <rect width="1200" height="1640" fill="url(#glowE)" />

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

      {/* open flap behind envelope */}
      <path
        d="M370 560 L600 380 L830 560"
        fill="var(--illustration-card)"
        stroke="var(--illustration-line-strong)"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* letter sliding out with lime check */}
      <g filter="url(#glowFE)">
        <rect
          x="440"
          y="430"
          width="320"
          height="240"
          rx="20"
          fill="var(--illustration-card)"
          stroke="var(--color-primary)"
          strokeWidth="3"
        />
      </g>
      <rect x="480" y="480" width="180" height="16" rx="8" fill="var(--illustration-line-strong)" />
      <rect x="480" y="516" width="240" height="16" rx="8" fill="var(--illustration-line)" />
      <rect x="480" y="552" width="140" height="16" rx="8" fill="var(--illustration-line)" />

      {/* envelope body in front */}
      <g>
        <path
          d="M370 560 h460 v270 a26 26 0 0 1 -26 26 h-408 a26 26 0 0 1 -26 -26 Z"
          fill="var(--illustration-card)"
          stroke="var(--illustration-line-strong)"
          strokeWidth="3"
        />
        <path
          d="M370 560 L600 720 L830 560"
          fill="none"
          stroke="var(--illustration-line-strong)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>

      {/* check badge */}
      <g filter="url(#glowFE)">
        <circle cx="820" cy="810" r="62" fill="var(--color-primary)" />
      </g>
      <path
        d="M792 810 L813 832 L850 788"
        stroke="var(--color-primary-foreground)"
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* verification code chips */}
      <g
        fontFamily="DejaVu Sans Mono, monospace"
        fontSize="44"
        fontWeight="bold"
        textAnchor="middle"
      >
        <g>
          <rect
            x="285"
            y="990"
            width="80"
            height="100"
            rx="18"
            fill="var(--illustration-card)"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
          />
          <text x="325" y="1055" fill="var(--illustration-accent-tint)">
            8
          </text>
        </g>
        <g>
          <rect
            x="375"
            y="990"
            width="80"
            height="100"
            rx="18"
            fill="var(--illustration-card)"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
          />
          <text x="415" y="1055" fill="var(--illustration-accent-tint)">
            F
          </text>
        </g>
        <g>
          <rect
            x="465"
            y="990"
            width="80"
            height="100"
            rx="18"
            fill="var(--illustration-card)"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
          />
          <text x="505" y="1055" fill="var(--illustration-accent-tint)">
            D
          </text>
        </g>
        <g>
          <rect
            x="555"
            y="990"
            width="80"
            height="100"
            rx="18"
            fill="var(--illustration-card)"
            stroke="var(--color-primary)"
            strokeWidth="2.5"
          />
          <text x="595" y="1055" fill="var(--illustration-accent-tint)">
            B
          </text>
        </g>
        {/* last two not typed yet */}
        <g>
          <rect
            x="645"
            y="990"
            width="80"
            height="100"
            rx="18"
            fill="var(--illustration-card)"
            stroke="var(--illustration-line-strong)"
            strokeWidth="2.5"
          />
          <rect x="681" y="1064" width="18" height="5" rx="2.5" fill="var(--color-primary)" />
        </g>
        <g>
          <rect
            x="735"
            y="990"
            width="80"
            height="100"
            rx="18"
            fill="var(--illustration-card)"
            stroke="var(--illustration-line-strong)"
            strokeWidth="2.5"
          />
        </g>
      </g>

      {/* dotted trail from envelope to code */}
      <path
        d="M600 860 C600 900, 560 930, 520 965"
        fill="none"
        stroke="var(--illustration-accent-trail)"
        strokeWidth="3"
        strokeDasharray="3 14"
        strokeLinecap="round"
      />

      {/* minimal status */}
      <text
        x="600"
        y="1310"
        fontFamily="DejaVu Sans Mono, monospace"
        fontSize="26"
        textAnchor="middle"
        fill="var(--color-primary)"
      >
        code sent
      </text>
    </svg>
  );
}
