import type { SVGProps } from "react";

export function LoginIllustration(props: SVGProps<SVGSVGElement>) {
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
        <radialGradient id="glowA" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.07" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <pattern id="dotsA" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="var(--illustration-dot)" />
        </pattern>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0" />
          <stop offset="55%" stopColor="var(--color-primary)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.55" />
        </linearGradient>
        <filter id="glowF" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="1640" fill="var(--illustration-bg)" />
      <rect width="1200" height="1640" fill="url(#dotsA)" />
      <rect width="1200" height="1640" fill="url(#glowA)" />

      {/* faint concentric rings watermark */}
      <g fill="none" stroke="var(--illustration-line)" strokeWidth="2">
        <circle cx="600" cy="720" r="430" />
        <circle cx="600" cy="720" r="560" />
        <circle cx="600" cy="720" r="690" />
      </g>

      {/* resume card */}
      <g>
        <rect
          x="310"
          y="330"
          width="580"
          height="780"
          rx="34"
          fill="var(--illustration-card)"
          stroke="var(--illustration-line-strong)"
          strokeWidth="2.5"
        />

        {/* header: avatar + name bars */}
        <circle cx="410" cy="440" r="42" fill="var(--illustration-line)" />
        <rect
          x="480"
          y="410"
          width="240"
          height="26"
          rx="13"
          fill="var(--illustration-line-strong)"
        />
        <rect x="480" y="452" width="160" height="20" rx="10" fill="var(--illustration-line)" />

        {/* text bars, some matched (lime) */}
        <g>
          <rect x="380" y="560" width="440" height="20" rx="10" fill="var(--illustration-line)" />
          <rect
            x="380"
            y="606"
            width="300"
            height="20"
            rx="10"
            fill="var(--color-primary)"
            opacity="0.9"
          />
          <rect x="700" y="606" width="120" height="20" rx="10" fill="var(--illustration-line)" />
          <rect x="380" y="652" width="440" height="20" rx="10" fill="var(--illustration-line)" />
          <rect x="380" y="698" width="180" height="20" rx="10" fill="var(--illustration-line)" />
          <rect
            x="580"
            y="698"
            width="180"
            height="20"
            rx="10"
            fill="var(--color-primary)"
            opacity="0.75"
          />

          <rect
            x="380"
            y="790"
            width="200"
            height="24"
            rx="12"
            fill="var(--illustration-line-strong)"
          />
          <rect x="380" y="840" width="440" height="20" rx="10" fill="var(--illustration-line)" />
          <rect x="380" y="886" width="360" height="20" rx="10" fill="var(--illustration-line)" />
        </g>

        {/* scan beam sweeping down, front line at y=930 */}
        <rect x="310" y="640" width="580" height="290" fill="url(#beam)" />
        <g filter="url(#glowF)">
          <rect x="296" y="926" width="608" height="6" rx="3" fill="var(--color-primary)" />
        </g>

        {/* unscanned rows below beam (dimmer) */}
        <g opacity="0.45">
          <rect x="380" y="980" width="440" height="20" rx="10" fill="var(--illustration-line)" />
          <rect x="380" y="1026" width="280" height="20" rx="10" fill="var(--illustration-line)" />
        </g>
      </g>

      {/* score arc badge overlapping card corner */}
      <g filter="url(#glowF)">
        <circle
          cx="880"
          cy="360"
          r="96"
          fill="var(--illustration-bg)"
          stroke="var(--illustration-line)"
          strokeWidth="12"
        />
      </g>
      {/* arc ~87% of circle, r=96 */}
      <circle
        cx="880"
        cy="360"
        r="96"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="525 78"
        transform="rotate(-90 880 360)"
      />
      <text
        x="880"
        y="378"
        fontFamily="DejaVu Sans Mono, monospace"
        fontSize="52"
        fontWeight="bold"
        textAnchor="middle"
        fill="var(--color-primary)"
      >
        87
      </text>

      {/* floating matched-keyword chips */}
      <g fontFamily="DejaVu Sans Mono, monospace" fontSize="22" textAnchor="middle">
        <rect
          x="120"
          y="620"
          width="150"
          height="52"
          rx="26"
          fill="var(--illustration-card)"
          stroke="var(--color-primary)"
          strokeWidth="2"
        />
        <text x="195" y="653" fill="var(--illustration-accent-tint)">
          python
        </text>
        <rect
          x="940"
          y="760"
          width="150"
          height="52"
          rx="26"
          fill="var(--illustration-card)"
          stroke="var(--color-primary)"
          strokeWidth="2"
        />
        <text x="1015" y="793" fill="var(--illustration-accent-tint)">
          django
        </text>
        <rect
          x="130"
          y="980"
          width="130"
          height="52"
          rx="26"
          fill="var(--illustration-card)"
          stroke="var(--illustration-line-strong)"
          strokeWidth="2"
        />
        <text x="195" y="1013" fill="var(--illustration-muted)">
          react
        </text>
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
        scanning · <tspan fill="var(--color-primary)">18 / 21 keywords</tspan>
      </text>
    </svg>
  );
}
