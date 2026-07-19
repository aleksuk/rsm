import type { SVGProps } from "react";

export function SignupIllustration(props: SVGProps<SVGSVGElement>) {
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
        <radialGradient id="glowB" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.07" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <pattern id="dotsB" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="var(--illustration-dot)" />
        </pattern>
        <filter id="glowFB" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="1640" fill="var(--illustration-bg)" />
      <rect width="1200" height="1640" fill="url(#dotsB)" />
      <rect width="1200" height="1640" fill="url(#glowB)" />

      {/* faint rings watermark */}
      <g fill="none" stroke="var(--illustration-line)" strokeWidth="2">
        <circle cx="600" cy="760" r="460" />
        <circle cx="600" cy="760" r="620" />
      </g>

      {/* back cards, fanned */}
      <g>
        <rect
          x="330"
          y="400"
          width="500"
          height="680"
          rx="30"
          fill="var(--illustration-card)"
          stroke="var(--illustration-line)"
          strokeWidth="2"
          transform="rotate(-9 580 740)"
        />
        <rect
          x="350"
          y="390"
          width="500"
          height="680"
          rx="30"
          fill="var(--illustration-card)"
          stroke="var(--illustration-line)"
          strokeWidth="2"
          transform="rotate(-4 600 730)"
        />
      </g>

      {/* front card: lime outline, the new one */}
      <g transform="rotate(3 620 720)">
        <g filter="url(#glowFB)">
          <rect
            x="370"
            y="380"
            width="500"
            height="680"
            rx="30"
            fill="var(--illustration-card)"
            stroke="var(--color-primary)"
            strokeWidth="3"
          />
        </g>
        {/* avatar + name */}
        <circle cx="460" cy="480" r="38" fill="var(--color-primary)" opacity="0.92" />
        <rect
          x="525"
          y="452"
          width="220"
          height="24"
          rx="12"
          fill="var(--illustration-line-strong)"
        />
        <rect x="525" y="490" width="140" height="18" rx="9" fill="var(--illustration-line)" />
        {/* body bars */}
        <rect x="430" y="590" width="380" height="18" rx="9" fill="var(--illustration-line)" />
        <rect x="430" y="632" width="300" height="18" rx="9" fill="var(--illustration-line)" />
        <rect x="430" y="674" width="380" height="18" rx="9" fill="var(--illustration-line)" />
        <rect
          x="430"
          y="756"
          width="180"
          height="22"
          rx="11"
          fill="var(--illustration-line-strong)"
        />
        <rect x="430" y="800" width="380" height="18" rx="9" fill="var(--illustration-line)" />
        <rect x="430" y="842" width="240" height="18" rx="9" fill="var(--illustration-line)" />
        {/* empty rows: dashed, to be filled */}
        <rect
          x="430"
          y="920"
          width="380"
          height="18"
          rx="9"
          fill="none"
          stroke="var(--illustration-accent-trail)"
          strokeWidth="2"
          strokeDasharray="8 10"
        />
        <rect
          x="430"
          y="962"
          width="280"
          height="18"
          rx="9"
          fill="none"
          stroke="var(--illustration-accent-trail)"
          strokeWidth="2"
          strokeDasharray="8 10"
        />
      </g>

      {/* plus badge on card corner */}
      <g filter="url(#glowFB)">
        <circle cx="900" cy="410" r="56" fill="var(--color-primary)" />
      </g>
      <path
        d="M900 382 V438 M872 410 H928"
        stroke="var(--color-primary-foreground)"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* orbiting dots */}
      <g fill="var(--color-primary)">
        <circle cx="230" cy="520" r="7" opacity="0.8" />
        <circle cx="180" cy="900" r="5" opacity="0.5" />
        <circle cx="1010" cy="700" r="6" opacity="0.6" />
        <circle cx="960" cy="1060" r="5" opacity="0.4" />
      </g>

      {/* minimal status */}
      <text
        x="600"
        y="1310"
        fontFamily="DejaVu Sans Mono, monospace"
        fontSize="26"
        textAnchor="middle"
        fill="var(--illustration-muted)"
      >
        new profile · <tspan fill="var(--color-primary)">ready to scan</tspan>
      </text>
    </svg>
  );
}
