import { Check } from 'lucide-react'
import type { Status } from '../store/types'

export const STAGES = [
  { key: 'report', label: 'بلاغ + وصف ذكي', who: 'المُصلّي' },
  { key: 'imam', label: 'اعتماد الإمام', who: 'الإمام / المؤذّن' },
  { key: 'offers', label: 'عروض المورّدين واختيار الإمام', who: 'المورّدون → الذكاء يرتّب → الإمام يختار' },
  { key: 'fund', label: 'تبرّعات محجوزة', who: 'المتبرّع' },
  { key: 'fix', label: 'تنفيذ الإصلاح', who: 'المورّد الفائز' },
  { key: 'release', label: 'اعتماد وصرف المبلغ', who: 'الإمام → المتبرّعون' },
] as const

/** Maps a problem status to "how far along" it is (0..6, where 6 = fully done). */
export function statusToIndex(status: Status): number {
  switch (status) {
    case 'reported':
      return 0
    case 'duplicate':
      return 0
    case 'pending_imam':
      return 1
    case 'confirmed':
    case 'bidding':
    case 'offer_selected':
      return 2
    case 'funding':
      return 3
    case 'in_progress':
      return 4
    case 'completed':
      return 5
    case 'approved':
      return 6
  }
}

export function LifecycleStepper({ status, dense = false }: { status: Status; dense?: boolean }) {
  const current = statusToIndex(status)
  return (
    <ol className="relative space-y-0">
      {STAGES.map((stage, i) => {
        const done = i < current
        const active = i === current
        const future = i > current
        return (
          <li key={stage.key} className="relative flex gap-3 pb-4 last:pb-0">
            {/* connector */}
            {i < STAGES.length - 1 && (
              <span
                className={`absolute right-[13px] top-7 -z-0 h-[calc(100%-12px)] w-0.5 ${
                  done ? 'bg-teal-400/70' : 'bg-white/10'
                }`}
              />
            )}
            <span
              className={`relative z-10 mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition ${
                done
                  ? 'bg-teal-400 text-ink-800'
                  : active
                    ? 'bg-azure-500 text-white ring-4 ring-azure-500/25'
                    : 'bg-white/8 text-lav-400'
              }`}
            >
              {done ? <Check size={15} strokeWidth={3} /> : i + 1}
            </span>
            <div className={`pt-0.5 ${future ? 'opacity-50' : ''}`}>
              <div
                className={`font-display text-sm font-bold ${
                  active ? 'text-azure-200' : 'text-white'
                }`}
              >
                {stage.label}
              </div>
              {!dense && <div className="font-body text-[11px] text-lav-300">{stage.who}</div>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
