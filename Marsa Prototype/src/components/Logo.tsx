interface LogoProps {
  size?: number
  showWord?: boolean
  tagline?: boolean
  className?: string
}

/** The Marsa mark — a mihrab arch / harbour gateway, the "sea at night" mosque. */
export function MarsaMark({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="marsaArch" x1="32" y1="6" x2="32" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#CFE0FA" />
        </linearGradient>
      </defs>
      {/* outer mihrab arch */}
      <path
        d="M14 56V30c0-9.94 8.06-18 18-18s18 8.06 18 18v26"
        stroke="url(#marsaArch)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* inner reflection — a second arch echoing the first (the harbour ripple) */}
      <path
        d="M32 14c0 8-6 12-6 18s2.7 10 6 10 6-4 6-10-6-10-6-18Z"
        fill="url(#marsaArch)"
      />
      {/* finial */}
      <circle cx="32" cy="8" r="3.2" fill="#6FC6C6" />
    </svg>
  )
}

export function Logo({ size = 40, showWord = true, tagline = false, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <MarsaMark size={size} />
      {showWord && (
        <div className="leading-none">
          <div
            className="font-display font-black text-white"
            style={{ fontSize: size * 0.72 }}
          >
            مرسى
          </div>
          {tagline && (
            <div className="mt-1 font-body text-[11px] font-medium text-lav-300">
              منصة العناية بالمساجد
            </div>
          )}
        </div>
      )}
    </div>
  )
}
