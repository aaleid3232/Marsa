import type { Severity, Status, Offer } from '../store/types'

/** SAR amount, Arabic-friendly, with the official rial glyph fallback ﷼ */
export function sar(n: number): string {
  return `${Math.round(n).toLocaleString('en-US')} ﷼`
}

export const SEVERITY: Record<
  Severity,
  { label: string; dot: string; text: string; bg: string }
> = {
  urgent: { label: 'عاجل', dot: 'bg-rose-500', text: 'text-rose-200', bg: 'bg-rose-500/15' },
  high: { label: 'مرتفع', dot: 'bg-orange-400', text: 'text-orange-200', bg: 'bg-orange-500/15' },
  medium: { label: 'متوسط', dot: 'bg-amber-300', text: 'text-amber-100', bg: 'bg-amber-400/15' },
  low: { label: 'منخفض', dot: 'bg-teal-300', text: 'text-teal-100', bg: 'bg-teal-400/15' },
}

export const STATUS_META: Record<Status, { label: string; tone: string }> = {
  reported: { label: 'قيد الفحص الذكي', tone: 'text-lav-200 bg-white/10' },
  duplicate: { label: 'بلاغ مكرّر', tone: 'text-slate-300 bg-white/5' },
  pending_imam: { label: 'بانتظار اعتماد الإمام', tone: 'text-amber-100 bg-amber-400/15' },
  confirmed: { label: 'معتمد — إشعار المورّدين', tone: 'text-azure-300 bg-azure-500/15' },
  bidding: { label: 'استقبال عروض الأسعار', tone: 'text-azure-200 bg-azure-500/15' },
  offer_selected: { label: 'تم اختيار أفضل عرض', tone: 'text-teal-200 bg-teal-400/15' },
  funding: { label: 'مفتوح للتبرّع', tone: 'text-teal-100 bg-teal-400/20' },
  in_progress: { label: 'جارٍ الإصلاح', tone: 'text-sky-100 bg-sky-500/20' },
  completed: { label: 'بانتظار اعتماد الإصلاح', tone: 'text-amber-100 bg-amber-400/15' },
  approved: { label: 'تم الإصلاح وصرف المبلغ', tone: 'text-emerald-100 bg-emerald-500/20' },
}

/**
 * The "AI" offer ranking: blends price (cheaper is better) and vendor rating.
 * Returns offers with aiScore set (0..100), best first.
 */
export function rankOffers(offers: Offer[]): Offer[] {
  if (offers.length === 0) return []
  const minPrice = Math.min(...offers.map((o) => o.price))
  const scored = offers.map((o) => {
    const priceScore = (minPrice / o.price) * 100 // 100 for cheapest
    const ratingScore = (o.rating / 5) * 100
    // 55% price, 45% rating — tunable
    const aiScore = Math.round(priceScore * 0.55 + ratingScore * 0.45)
    return { ...o, aiScore }
  })
  return scored.sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0))
}

export function pledgedTotal(pledges: { amount: number }[]): number {
  return pledges.reduce((s, p) => s + p.amount, 0)
}
