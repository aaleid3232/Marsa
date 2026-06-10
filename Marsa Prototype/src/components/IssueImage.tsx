/**
 * Illustrated "captured photo" of each problem type. Vector scenes that always
 * load and read clearly at any size, with a red ring highlighting the fault —
 * so the problem is obvious when presenting.
 */
import type { ReactNode } from 'react'

function Ring({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ff5a5f" strokeWidth="4" strokeDasharray="10 8" opacity="0.95" />
      <circle cx={cx} cy={cy} r={r} fill="#ff5a5f" opacity="0.08" />
    </g>
  )
}

const scenes: Record<string, ReactNode> = {
  // —— water leak under wudu sink ——
  plumbing: (
    <>
      <rect width="400" height="300" fill="#dfe7ef" />
      {/* tiled wall */}
      <rect width="400" height="200" fill="#e9eef4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="200" stroke="#cdd7e1" strokeWidth="2" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="#cdd7e1" strokeWidth="2" />
      ))}
      {/* floor */}
      <rect y="200" width="400" height="100" fill="#c2cdd8" />
      {/* sink */}
      <ellipse cx="200" cy="150" rx="70" ry="22" fill="#f7fafc" stroke="#aebccb" strokeWidth="3" />
      <ellipse cx="200" cy="150" rx="46" ry="13" fill="#d4dee8" />
      {/* faucet */}
      <rect x="194" y="96" width="12" height="40" rx="5" fill="#9fb0c0" />
      <rect x="194" y="92" width="34" height="10" rx="5" fill="#9fb0c0" />
      {/* drips + puddle */}
      <path d="M214 104 q3 8 0 14 q-3 -6 0 -14Z" fill="#4aa3e0" />
      <ellipse cx="210" cy="240" rx="64" ry="16" fill="#7cc1ec" opacity="0.85" />
      <ellipse cx="210" cy="240" rx="40" ry="9" fill="#aed8f5" opacity="0.9" />
      <Ring cx={210} cy={236} r={44} />
    </>
  ),
  // —— wall split AC, not cooling ——
  ac: (
    <>
      <rect width="400" height="300" fill="#eef1f6" />
      <rect width="400" height="300" fill="url(#acWall)" />
      <defs>
        <linearGradient id="acWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef2f7" />
          <stop offset="1" stopColor="#dde4ec" />
        </linearGradient>
      </defs>
      {/* AC unit */}
      <rect x="96" y="70" width="208" height="74" rx="14" fill="#ffffff" stroke="#c3cedb" strokeWidth="3" />
      <rect x="110" y="120" width="180" height="14" rx="7" fill="#e2e9f1" />
      <line x1="118" y1="127" x2="282" y2="127" stroke="#c3cedb" strokeWidth="2" />
      <circle cx="276" cy="92" r="5" fill="#ff5a5f" />
      {/* heat waves (red = warm, not cooling) */}
      {[150, 200, 250].map((x) => (
        <path key={x} d={`M${x} 165 q8 10 0 20 q-8 10 0 20`} fill="none" stroke="#ff8a5b" strokeWidth="4" strokeLinecap="round" />
      ))}
      <Ring cx={200} cy={107} r={70} />
    </>
  ),
  // —— corridor lighting out ——
  electrical: (
    <>
      <defs>
        <radialGradient id="corr" cx="0.5" cy="0.18" r="0.95">
          <stop offset="0" stopColor="#404a6b" />
          <stop offset="1" stopColor="#161c30" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="#1b2138" />
      <rect width="400" height="300" fill="url(#corr)" />
      {/* ceiling fixture (off) */}
      <rect x="150" y="34" width="100" height="20" rx="6" fill="#2a3350" stroke="#566189" strokeWidth="2" />
      <ellipse cx="200" cy="60" rx="52" ry="12" fill="#39435f" />
      {/* dead bulbs */}
      {[175, 200, 225].map((x) => (
        <circle key={x} cx={x} cy="58" r="7" fill="#525d80" />
      ))}
      {/* floor sheen */}
      <rect y="232" width="400" height="68" fill="#202845" />
      <Ring cx={200} cy={56} r={62} />
    </>
  ),
  // —— store door off its hinge ——
  doors: (
    <>
      <rect width="400" height="300" fill="#e7ddd0" />
      <rect width="400" height="300" fill="#efe7da" />
      {/* frame */}
      <rect x="120" y="40" width="170" height="240" fill="#cdbfa9" />
      <rect x="134" y="54" width="142" height="226" fill="#7c6448" />
      {/* door, tilted (broken hinge) */}
      <g transform="rotate(-6 150 60)">
        <rect x="138" y="58" width="120" height="222" rx="4" fill="#9a7c59" stroke="#6f5739" strokeWidth="3" />
        <rect x="150" y="74" width="96" height="80" rx="4" fill="#876b4b" />
        <rect x="150" y="166" width="96" height="100" rx="4" fill="#876b4b" />
        <circle cx="240" cy="170" r="5" fill="#d8c39a" />
      </g>
      {/* broken hinge marks */}
      <path d="M150 70 l16 6 M150 86 l16 4" stroke="#3a2e1f" strokeWidth="3" strokeLinecap="round" />
      <Ring cx={158} cy={80} r={34} />
    </>
  ),
  // —— torn prayer carpet ——
  carpet: (
    <>
      <rect width="400" height="300" fill="#0f5d49" />
      <rect width="400" height="300" fill="#137a5f" />
      {/* prayer-rug arches */}
      {[60, 160, 260, 360].map((x) => (
        <path key={x} d={`M${x - 36} 250 v-60 a36 36 0 0 1 72 0 v60Z`} fill="none" stroke="#0c5a45" strokeWidth="6" />
      ))}
      {/* borders */}
      <rect x="14" y="20" width="372" height="260" fill="none" stroke="#c9a84d" strokeWidth="6" rx="6" />
      <rect x="26" y="32" width="348" height="236" fill="none" stroke="#0c5a45" strokeWidth="3" rx="4" />
      {/* the tear */}
      <path d="M196 40 l10 50 l-16 40 l14 60 l-10 60" fill="none" stroke="#0a3b2e" strokeWidth="7" strokeLinejoin="round" />
      <path d="M196 40 l10 50 l-16 40 l14 60 l-10 60" fill="none" stroke="#b9893a" strokeWidth="2" strokeDasharray="4 6" />
      <Ring cx={196} cy={150} r={52} />
    </>
  ),
  // —— exhaust fan stopped ——
  ventilation: (
    <>
      <rect width="400" height="300" fill="#dde6ee" />
      <rect width="400" height="300" fill="#e6edf4" />
      {/* fan housing */}
      <rect x="120" y="50" width="160" height="160" rx="16" fill="#ffffff" stroke="#bcc8d6" strokeWidth="3" />
      <circle cx="200" cy="130" r="66" fill="#eef3f8" stroke="#c4d0dd" strokeWidth="3" />
      {/* blades */}
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d="M200 130 q34 -12 44 -40 q-22 4 -44 40Z" fill="#cdd8e4" transform={`rotate(${a} 200 130)`} />
      ))}
      <circle cx="200" cy="130" r="12" fill="#9fb0c0" />
      {/* odor squiggles */}
      {[170, 200, 230].map((x) => (
        <path key={x} d={`M${x} 226 q8 8 0 16 q-8 8 0 16`} fill="none" stroke="#9aa7b6" strokeWidth="3" strokeLinecap="round" />
      ))}
      <Ring cx={200} cy={130} r={74} />
    </>
  ),
  // —— peeling / cracked paint ——
  paint: (
    <>
      <rect width="400" height="300" fill="#e8e2d6" />
      <rect width="400" height="300" fill="#efe9dd" />
      {/* crack */}
      <path d="M210 20 l-14 70 l22 40 l-26 60 l16 90" fill="none" stroke="#b9ad96" strokeWidth="4" />
      <path d="M196 90 l-40 24 M218 130 l44 18 M192 190 l-46 16" stroke="#c8bca6" strokeWidth="3" />
      {/* peeling patch */}
      <path d="M250 110 q40 -10 56 20 q6 40 -30 52 q-44 6 -40 -36 q2 -26 14 -36Z" fill="#d8cfbd" stroke="#bcae95" strokeWidth="3" />
      <path d="M262 120 q30 -4 40 16" fill="none" stroke="#a99b80" strokeWidth="2" />
      <Ring cx={272} cy={150} r={52} />
    </>
  ),
  // —— general maintenance / tools ——
  other: (
    <>
      <rect width="400" height="300" fill="#dde3ec" />
      <rect width="400" height="300" fill="#e7ecf3" />
      {/* wrench */}
      <g transform="rotate(-32 200 150)">
        <rect x="150" y="140" width="120" height="20" rx="10" fill="#8a98a8" />
        <path d="M150 150 a22 22 0 1 0 -2 -16 l14 8 l8 -10 l-12 -10 a22 22 0 0 0 -8 28Z" fill="#8a98a8" />
        <path d="M270 150 a22 22 0 1 1 2 -16 l-14 8 l-8 -10 l12 -10 a22 22 0 0 1 8 28Z" fill="#8a98a8" />
      </g>
      {/* screwdriver */}
      <g transform="rotate(28 200 150)">
        <rect x="170" y="196" width="86" height="12" rx="6" fill="#c4cedb" />
        <rect x="150" y="194" width="26" height="16" rx="6" fill="#e0a23c" />
      </g>
      <Ring cx={200} cy={150} r={70} />
    </>
  ),
}

// —— the clean "after" scene, shown once a problem is fixed ——
const fixedScene = (
  <>
    <defs>
      <linearGradient id="fixBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#eef7f2" />
        <stop offset="1" stopColor="#d6ece2" />
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#fixBg)" />
    <rect y="214" width="400" height="86" fill="#cae3d8" />
    {/* tidy mihrab arch */}
    <path d="M150 214V150a50 50 0 0 1 100 0v64" fill="#ffffff" opacity="0.7" />
    <path d="M150 214V150a50 50 0 0 1 100 0v64" fill="none" stroke="#1b9e74" strokeWidth="5" />
    <path d="M200 118c0 14-12 22-12 34s6 18 12 18 12-6 12-18-12-20-12-34Z" fill="#c9a84d" />
    {/* sparkles */}
    {[
      [70, 80],
      [330, 70],
      [110, 180],
      [300, 175],
    ].map(([x, y]) => (
      <path
        key={`${x}-${y}`}
        d={`M${x} ${y - 12} q3 9 12 12 q-9 3 -12 12 q-3 -9 -12 -12 q9 -3 12 -12Z`}
        fill="#3fae8b"
        opacity="0.65"
      />
    ))}
    {/* green check badge */}
    <circle cx="200" cy="168" r="34" fill="#1b9e74" />
    <path d="M185 168l11 11 20 -23" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

export function IssueImage({
  categoryKey,
  className = '',
  variant = 'problem',
}: {
  categoryKey: string
  className?: string
  variant?: 'problem' | 'fixed'
}) {
  const scene = variant === 'fixed' ? fixedScene : (scenes[categoryKey] ?? scenes.other)
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label="صورة المشكلة"
    >
      {scene}
      {/* soft photo vignette */}
      <rect width="400" height="300" fill="url(#vig)" />
      <defs>
        <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.65" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#0a0e2a" stopOpacity="0.28" />
        </radialGradient>
      </defs>
    </svg>
  )
}
