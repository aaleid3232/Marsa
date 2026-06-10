import { type ReactNode } from 'react'
import { Sparkles, Star, MapPin, ChevronRight } from 'lucide-react'
import { IssueImage } from './IssueImage'
import { SEVERITY, STATUS_META } from '../lib/format'
import type { Problem, Severity, Status } from '../store/types'
import { mosqueOf } from '../store/store'

export function SeverityBadge({ severity }: { severity: Severity }) {
  const s = SEVERITY[severity]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${s.bg} ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

export function StatusBadge({ status }: { status: Status }) {
  const m = STATUS_META[status]
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${m.tone}`}>
      {m.label}
    </span>
  )
}

/** AI accent pill used everywhere the "ذكاء مرسى" acts. */
export function AiPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-azure-500/25 to-teal-400/25 px-2.5 py-1 text-xs font-bold text-teal-100 ring-1 ring-azure-400/30">
      <Sparkles size={13} className="text-teal-300" />
      {children}
    </span>
  )
}

/** The "captured photo" of a problem — an illustrated scene of the actual fault. */
export function PhotoTile({
  problem,
  className = '',
  rounded = 'rounded-2xl',
}: {
  problem: Problem
  className?: string
  rounded?: string
}) {
  return (
    <div className={`relative overflow-hidden bg-ink-900 ${rounded} ${className}`}>
      <IssueImage categoryKey={problem.categoryKey} className="h-full w-full" />
      <div className="absolute bottom-1.5 right-1.5 rounded-md bg-black/45 px-1.5 py-0.5 text-[9px] font-medium text-white/90 backdrop-blur">
        صورة المشكلة
      </div>
    </div>
  )
}

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-amber-300">
      <Star size={size} className="fill-amber-300" />
      <span className="font-body text-xs font-bold text-lav-100 tnum">{rating.toFixed(1)}</span>
    </span>
  )
}

export function MosqueLine({ problem, showDistance = true }: { problem: Problem; showDistance?: boolean }) {
  const m = mosqueOf(problem.mosqueId)
  return (
    <span className="inline-flex items-center gap-1 text-xs text-lav-300">
      <MapPin size={13} className="text-azure-300" />
      {m.name} · {m.district}
      {showDistance && <span className="tnum text-teal-200"> · {m.distanceKm} كم</span>}
    </span>
  )
}

export function ProgressBar({ value, goal }: { value: number; goal: number }) {
  const pct = Math.min(100, Math.round((value / goal) * 100))
  return (
    <div className="space-y-1.5">
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-l from-teal-400 to-azure-400 transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between font-body text-xs text-lav-300 tnum">
        <span className="font-bold text-teal-200">{pct}%</span>
        <span>الهدف</span>
      </div>
    </div>
  )
}

/** A tappable card row for a problem (used in lists). */
export function ProblemRow({
  problem,
  onClick,
  trailing,
}: {
  problem: Problem
  onClick?: () => void
  trailing?: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-right transition hover:bg-white/[0.07] active:scale-[0.99]"
    >
      <PhotoTile problem={problem} className="h-16 w-16 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <SeverityBadge severity={problem.severity} />
        </div>
        <div className="mt-1 truncate font-display text-sm font-bold text-white">
          {problem.title}
        </div>
        <div className="mt-1">
          <MosqueLine problem={problem} />
        </div>
      </div>
      {trailing ?? (
        <ChevronRight className="shrink-0 rotate-180 text-lav-400 transition group-hover:-translate-x-0.5" size={18} />
      )}
    </button>
  )
}

export function SectionTitle({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <h3 className="font-display text-base font-extrabold text-white">{children}</h3>
      {hint && <span className="font-body text-xs text-lav-300">{hint}</span>}
    </div>
  )
}

/** In-phone header bar. */
export function AppHeader({
  title,
  subtitle,
  right,
  onBack,
}: {
  title: string
  subtitle?: string
  right?: ReactNode
  onBack?: () => void
}) {
  return (
    <div className="sticky top-0 z-20 -mt-px border-b border-white/8 bg-ink-800/85 px-4 pb-3 pt-2 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {onBack && (
            <button
              onClick={onBack}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/8 text-lav-100 transition hover:bg-white/15"
            >
              <ChevronRight size={18} />
            </button>
          )}
          <div>
            <div className="font-display text-lg font-extrabold text-white">{title}</div>
            {subtitle && <div className="font-body text-xs text-lav-300">{subtitle}</div>}
          </div>
        </div>
        {right}
      </div>
    </div>
  )
}
