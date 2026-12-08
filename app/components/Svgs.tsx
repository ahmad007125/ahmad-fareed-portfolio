import React from "react"
import { cn } from "@/lib/utils"

/* ================= Grid ================= */
export function Grid({ className }: { className?: string }) {
  return (
    <svg
      version="1.1"
      viewBox="0 0 1920 800"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-auto", className)}
      aria-hidden="true"
    >
      <defs>
        <style>
          {`
            .st0 {
              fill: none;
              stroke: currentColor;
              stroke-dasharray: 2,2;
            }
          `}
        </style>
      </defs>

      {[
        50.5, 120.5, 190.5, 260.5, 330.5, 400.5, 470.5, 540.5, 610.5, 680.5,
        750.5, 820.5, 890.5, 960.5, 1030.5, 1100.5, 1170.5, 1240.5, 1310.5,
        1380.5, 1450.5, 1520.5, 1590.5, 1660.5, 1730.5, 1800.5, 1870.5,
      ].map((x) => (
        <line key={`v-${x}`} className="st0" x1={x} y1="0" x2={x} y2="800" />
      ))}

      {[
        49.5, 119.5, 189.5, 259.5, 329.5, 399.5, 469.5, 539.5, 609.5, 679.5,
        749.5,
      ].map((y) => (
        <line key={`h-${y}`} className="st0" x1="0" y1={y} x2="1920" y2={y} />
      ))}
    </svg>
  )
}

/* ================= Circle ================= */
export function Circle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

/* ================= Next.js-Style Architectural Hero Backdrop ================= */
export function NextJsHeroBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
    >
      {/* Precision architectural grid masked softly at edges */}
      <div
        className="bg-arch-grid absolute inset-0 opacity-70 dark:opacity-45"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 35%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient radial light blooms */}
      <div className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/14 blur-3xl dark:bg-primary/20" />
      <div className="absolute top-1/3 -right-24 h-[340px] w-[340px] rounded-full bg-primary/10 blur-3xl dark:bg-primary/15" />

      {/* Architectural SVG intersection nodes, orbital arcs & geometric rays */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full object-cover opacity-75 dark:opacity-65"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="af-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.32" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sweeping architectural orbital arcs */}
        <circle
          cx="1080"
          cy="240"
          r="320"
          stroke="url(#af-arc-grad)"
          strokeWidth="1"
          className="text-primary"
        />
        <circle
          cx="1080"
          cy="240"
          r="460"
          stroke="url(#af-arc-grad)"
          strokeWidth="1"
          strokeDasharray="6 8"
          className="text-primary"
        />
        <path
          d="M-80 540 C 320 420, 640 660, 1520 340"
          stroke="url(#af-arc-grad)"
          strokeWidth="1.2"
          className="text-primary"
        />

        {/* Subtle geometric isometric prism & floating wireframe squares */}
        <g className="text-primary/25 dark:text-primary/35">
          <polygon
            points="1260,110 1310,138 1310,194 1260,222 1210,194 1210,138"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
          <line x1="1260" y1="110" x2="1260" y2="222" stroke="currentColor" strokeWidth="0.8" />
          <line x1="1210" y1="138" x2="1260" y2="166" stroke="currentColor" strokeWidth="0.8" />
          <line x1="1310" y1="138" x2="1260" y2="166" stroke="currentColor" strokeWidth="0.8" />
        </g>

        {/* Next.js-inspired crosshair (+) intersection markers */}
        {[
          [192, 128],
          [448, 64],
          [768, 192],
          [960, 128],
          [1280, 320],
          [256, 448],
          [640, 512],
          [1088, 576],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`} className="text-primary/45 dark:text-primary/55">
            <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="currentColor" strokeWidth="1.25" />
            <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="currentColor" strokeWidth="1.25" />
          </g>
        ))}
      </svg>
    </div>
  )
}

/* ================= Section Ambient Shapes ================= */
export function SectionAmbientShapes({
  variant = "default",
  className,
}: {
  variant?: "default" | "hero-light" | "rings"
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
    >
      <div
        className="bg-arch-grid absolute inset-0 opacity-35 dark:opacity-25"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 50%, #000 20%, transparent 100%)",
        }}
      />
      {variant === "rings" ? (
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-55 dark:opacity-45"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="140"
            cy="120"
            r="180"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="text-primary/25"
          />
          <circle
            cx="1060"
            cy="480"
            r="220"
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary/20"
          />
          <path
            d="M40 500 L180 360 M1020 140 L1140 20"
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary/20"
          />
        </svg>
      ) : (
        <>
          <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15" />
          <div className="absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15" />
        </>
      )}
    </div>
  )
}

/* ================= Architectural Corner Crosshairs ================= */
export function CornerCrosshairs({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 select-none", className)}>
      <span className="absolute left-3 top-3 text-xs font-mono leading-none text-primary/45">+</span>
      <span className="absolute right-3 top-3 text-xs font-mono leading-none text-primary/45">+</span>
      <span className="absolute bottom-3 left-3 text-xs font-mono leading-none text-primary/45">+</span>
      <span className="absolute bottom-3 right-3 text-xs font-mono leading-none text-primary/45">+</span>
    </div>
  )
}

/* ================= Web Design Custom Vector ================= */
export function WebDesignIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-16 w-auto", className)}
      aria-hidden="true"
    >
      <rect
        x="6"
        y="8"
        width="84"
        height="62"
        rx="8"
        className="stroke-primary/50 fill-background/80"
        strokeWidth="1.75"
      />
      <line x1="6" y1="22" x2="90" y2="22" className="stroke-border" strokeWidth="1.5" />
      <circle cx="15" cy="15" r="2" className="fill-primary/60" />
      <circle cx="22" cy="15" r="2" className="fill-primary/35" />
      <circle cx="29" cy="15" r="2" className="fill-primary/20" />
      <rect x="14" y="30" width="38" height="8" rx="3" className="fill-primary/25" />
      <rect x="14" y="42" width="28" height="4" rx="2" className="fill-foreground/20" />
      <rect x="14" y="50" width="22" height="10" rx="5" className="fill-primary" />
      <rect
        x="58"
        y="29"
        width="24"
        height="31"
        rx="4"
        className="fill-primary/10 stroke-primary/30"
        strokeWidth="1.25"
      />
      <rect
        x="78"
        y="26"
        width="36"
        height="54"
        rx="7"
        className="fill-card stroke-primary"
        strokeWidth="1.75"
      />
      <rect x="85" y="35" width="22" height="12" rx="3" className="fill-primary/20" />
      <rect x="85" y="52" width="18" height="3.5" rx="1.75" className="fill-foreground/25" />
      <rect x="85" y="59" width="14" height="3.5" rx="1.75" className="fill-foreground/15" />
      <rect x="90" y="72" width="12" height="2.5" rx="1.25" className="fill-primary/50" />
    </svg>
  )
}

/* ================= Graphic Design Custom Vector ================= */
export function GraphicDesignIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-16 w-auto", className)}
      aria-hidden="true"
    >
      <rect
        x="10"
        y="14"
        width="54"
        height="62"
        rx="8"
        className="fill-background/80 stroke-primary/45"
        strokeWidth="1.75"
      />
      <path
        d="M24 56L40 28L56 56H24Z"
        className="fill-primary/15 stroke-primary"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="24" r="3.5" className="fill-card stroke-primary" strokeWidth="1.5" />
      <circle cx="23" cy="56" r="3" className="fill-card stroke-primary" strokeWidth="1.5" />
      <circle cx="57" cy="56" r="3" className="fill-card stroke-primary" strokeWidth="1.5" />
      <rect
        x="60"
        y="12"
        width="48"
        height="30"
        rx="6"
        className="fill-card stroke-border"
        strokeWidth="1.5"
      />
      <circle cx="74" cy="27" r="7" className="fill-primary/25 stroke-primary" strokeWidth="1.5" />
      <rect x="86" y="22" width="15" height="3.5" rx="1.75" className="fill-foreground/30" />
      <rect x="86" y="29" width="11" height="3" rx="1.5" className="fill-foreground/20" />
      <rect
        x="70"
        y="48"
        width="38"
        height="28"
        rx="14"
        className="fill-primary/15 stroke-primary/60"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path
        d="M89 56L91.5 61.5L97 62L93 66L94 71.5L89 68.5L84 71.5L85 66L81 62L86.5 61.5L89 56Z"
        className="fill-primary/70"
      />
    </svg>
  )
}

/* ================= Caricature Art Custom Vector ================= */
export function CaricatureIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-16 w-auto", className)}
      aria-hidden="true"
    >
      <circle cx="48" cy="44" r="32" className="fill-primary/10 stroke-primary/30" strokeWidth="1.5" />
      <path
        d="M32 37C32 26 40 19 49 19C58 19 65 26 65 37C65 48 58 56 49 56C40 56 32 48 32 37Z"
        className="fill-card stroke-primary"
        strokeWidth="1.75"
      />
      <path
        d="M33 32C35 22 44 17 53 19C61 21 65 28 64 35C59 31 54 29 48 29C42 29 37 30 33 32Z"
        className="fill-primary/25 stroke-primary"
        strokeWidth="1.5"
      />
      <circle cx="43" cy="39" r="2.2" className="fill-foreground" />
      <circle cx="55" cy="39" r="2.2" className="fill-foreground" />
      <path
        d="M42 46C45 49.5 52 49.5 55 46"
        className="stroke-primary"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M35 69C37 60 43 57 49 57C55 57 61 60 63 69"
        className="stroke-primary/70"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M78 65L101 24C102.5 21.5 106 23.5 104.5 26L82 67L75 71L78 65Z"
        className="fill-primary/20 stroke-primary"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="96" cy="59" r="8" className="fill-primary/15 stroke-primary/40" strokeWidth="1.25" />
    </svg>
  )
}

/* ================= Subtle Decorative Dot Pattern ================= */
export function SubtleDotPattern({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none select-none text-primary/20", className)}
      width="160"
      height="160"
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="af-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="160" height="160" fill="url(#af-dots)" />
    </svg>
  )
}
