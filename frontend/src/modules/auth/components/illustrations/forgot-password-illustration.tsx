import type { SVGProps } from "react";

export function ForgotPasswordIllustration(props: SVGProps<SVGSVGElement>) {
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
        <radialGradient id="glowC" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <pattern id="dotsC" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="var(--illustration-dot)" />
        </pattern>
        <filter id="glowFC" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="1640" fill="var(--illustration-bg)" />
      <rect width="1200" height="1640" fill="url(#dotsC)" />
      <rect width="1200" height="1640" fill="url(#glowC)" />

      {/* big dashed orbit */}
      <circle
        cx="600"
        cy="700"
        r="330"
        fill="none"
        stroke="var(--illustration-line)"
        strokeWidth="2.5"
        strokeDasharray="4 18"
      />
      <circle
        cx="600"
        cy="700"
        r="440"
        fill="none"
        stroke="var(--illustration-line)"
        strokeWidth="2"
      />

      {/* central lock ring with keyhole */}
      <g filter="url(#glowFC)">
        <circle
          cx="600"
          cy="700"
          r="190"
          fill="var(--illustration-card)"
          stroke="var(--color-primary)"
          strokeWidth="4"
        />
      </g>
      {/* shackle */}
      <path
        d="M520 545 v-55 a80 80 0 0 1 160 0 v55"
        fill="none"
        stroke="var(--illustration-line-strong)"
        strokeWidth="26"
        strokeLinecap="round"
      />
      {/* keyhole */}
      <circle
        cx="600"
        cy="668"
        r="44"
        fill="var(--illustration-bg)"
        stroke="var(--color-primary)"
        strokeWidth="5"
      />
      <path
        d="M600 700 L578 796 a12 12 0 0 0 12 14 h20 a12 12 0 0 0 12 -14 Z"
        fill="var(--illustration-bg)"
        stroke="var(--color-primary)"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* asterisks orbiting: forgotten password dissolving */}
      <g
        fontFamily="DejaVu Sans Mono, monospace"
        fontSize="44"
        fill="var(--illustration-muted)"
        textAnchor="middle"
      >
        <text x="600" y="345" opacity="0.9">
          *
        </text>
        <text x="852" y="500" opacity="0.7">
          *
        </text>
        <text x="920" y="770" opacity="0.5">
          *
        </text>
        <text x="790" y="990" opacity="0.35">
          *
        </text>
        <text x="410" y="1010" opacity="0.25">
          *
        </text>
        <text x="300" y="820" opacity="0.15">
          *
        </text>
      </g>

      {/* key on the orbit */}
      <g transform="rotate(-32 600 700)">
        <g transform="translate(600 370)" filter="url(#glowFC)">
          <circle cx="0" cy="0" r="34" fill="none" stroke="var(--color-primary)" strokeWidth="10" />
          <path
            d="M28 20 L96 88 M70 62 l22 -22 M92 84 l20 -20"
            stroke="var(--color-primary)"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* envelope chip: reset link on its way */}
      <g transform="rotate(6 950 1030)">
        <rect
          x="850"
          y="980"
          width="220"
          height="140"
          rx="22"
          fill="var(--illustration-card)"
          stroke="var(--color-primary)"
          strokeWidth="3"
        />
        <path
          d="M858 996 L960 1066 L1062 996"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="1068" cy="984" r="22" fill="var(--color-primary)" />
        <text
          x="1068"
          y="993"
          fontFamily="DejaVu Sans Mono, monospace"
          fontSize="26"
          fontWeight="bold"
          textAnchor="middle"
          fill="var(--color-primary-foreground)"
        >
          1
        </text>
      </g>
      {/* dotted trail from lock to envelope */}
      <path
        d="M760 830 C840 880, 860 930, 900 975"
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
        fill="var(--illustration-muted)"
      >
        reset link sent · <tspan fill="var(--color-primary)">check your inbox</tspan>
      </text>
    </svg>
  );
}
