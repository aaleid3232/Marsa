import { useState, type ReactNode } from 'react'
import {
  ShieldCheck,
  Check,
  X,
  Sparkles,
  Trophy,
  Users,
  BadgeCheck,
  Wallet,
  ClipboardList,
} from 'lucide-react'
import {
  AppHeader,
  AiPill,
  SeverityBadge,
  StatusBadge,
  PhotoTile,
  MosqueLine,
  Stars,
} from '../components/ui'
import { LifecycleStepper } from '../components/Lifecycle'
import { categoryOf } from '../lib/categories'
import { sar, pledgedTotal } from '../lib/format'
import { useStore } from '../store/store'
import type { Problem } from '../store/types'

type Tab = 'review' | 'offers' | 'approve' | 'tracking'

export function RoleImam() {
  const { problems, imamConfirm, imamDismiss, imamSelectOffer, imamApproveFix } = useStore()
  const [tab, setTab] = useState<Tab>('review')
  const [openId, setOpenId] = useState<string | null>(null)
  const [flash, setFlash] = useState<string | null>(null)

  const review = problems.filter((p) => p.status === 'pending_imam')
  const offers = problems.filter((p) => p.status === 'bidding')
  const approve = problems.filter((p) => p.status === 'completed')
  const tracking = problems.filter((p) =>
    ['offer_selected', 'funding', 'in_progress', 'approved'].includes(p.status),
  )

  const open = openId ? problems.find((p) => p.id === openId) : undefined

  function showFlash(msg: string) {
    setFlash(msg)
    setOpenId(null)
    setTimeout(() => setFlash(null), 2400)
  }

  if (open) {
    return (
      <ImamDetail
        problem={open}
        onBack={() => setOpenId(null)}
        onConfirm={() => {
          imamConfirm(open.id)
          showFlash('تمّ اعتماد البلاغ — وإشعار المورّدين المعتمدين')
        }}
        onDismiss={() => {
          imamDismiss(open.id)
          showFlash('تمّ صرف النظر عن البلاغ')
        }}
        onSelectOffer={(offerId) => {
          imamSelectOffer(open.id, offerId)
          showFlash('تمّ اختيار العرض — وفُتح باب التبرّع للمجتمع')
        }}
        onApproveFix={() => {
          imamApproveFix(open.id)
          showFlash('تمّ اعتماد الإصلاح — وصرف المبلغ من المتبرّعين للمورّد')
        }}
      />
    )
  }

  const lists: Record<Tab, Problem[]> = { review, offers, approve, tracking }
  const current = lists[tab]

  return (
    <div className="min-h-full bg-ink-800 pb-8">
      <AppHeader
        title="لوحة الإمام"
        subtitle="مسجد النور · حي الياسمين"
        right={
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-500/20 ring-1 ring-gold-500/40">
            <ShieldCheck size={20} className="text-gold-400" />
          </div>
        }
      />

      {flash && (
        <div className="mx-4 mt-4 flex items-center gap-2 rounded-2xl border border-teal-400/30 bg-teal-400/15 p-3 font-body text-sm text-teal-100 animate-fade-up">
          <BadgeCheck size={18} className="shrink-0 text-teal-300" />
          {flash}
        </div>
      )}

      {/* tabs */}
      <div className="sticky top-[57px] z-10 flex gap-1 bg-ink-800/90 px-3 py-3 backdrop-blur">
        <TabBtn active={tab === 'review'} onClick={() => setTab('review')} count={review.length}>
          البلاغات
        </TabBtn>
        <TabBtn active={tab === 'offers'} onClick={() => setTab('offers')} count={offers.length}>
          العروض
        </TabBtn>
        <TabBtn active={tab === 'approve'} onClick={() => setTab('approve')} count={approve.length}>
          الإصلاح
        </TabBtn>
        <TabBtn active={tab === 'tracking'} onClick={() => setTab('tracking')} count={tracking.length}>
          المتابعة
        </TabBtn>
      </div>

      <div className="space-y-3 p-4">
        {tab === 'review' && (
          <p className="rounded-xl bg-azure-500/10 p-3 font-body text-xs leading-relaxed text-lav-200">
            <Sparkles size={13} className="ml-1 inline text-teal-300" />
            هذه البلاغات فريدة — أزال الذكاء التكرار قبل عرضها عليك.
          </p>
        )}
        {tab === 'offers' && (
          <p className="rounded-xl bg-teal-400/10 p-3 font-body text-xs leading-relaxed text-lav-200">
            <Sparkles size={13} className="ml-1 inline text-teal-300" />
            رتّب الذكاء العروض من الأفضل إلى الأقل — افتح البلاغ واختر العرض الأنسب.
          </p>
        )}
        {current.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center font-body text-sm text-lav-400">
            لا يوجد عناصر هنا حاليًا
          </div>
        )}
        {current.map((p) => (
          <button
            key={p.id}
            onClick={() => setOpenId(p.id)}
            className="flex w-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-right transition hover:bg-white/[0.07]"
          >
            <PhotoTile problem={p} className="h-16 w-16 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center gap-2">
                <SeverityBadge severity={p.severity} />
                {tab === 'offers' ? (
                  <span className="font-body text-[11px] font-bold text-teal-200 tnum">{p.offers.length} عروض</span>
                ) : (
                  tab !== 'review' && <StatusBadge status={p.status} />
                )}
              </div>
              <div className="truncate font-display text-sm font-bold text-white">{p.title}</div>
              <div className="mt-1">
                <MosqueLine problem={p} showDistance={false} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function ImamDetail({
  problem,
  onBack,
  onConfirm,
  onDismiss,
  onSelectOffer,
  onApproveFix,
}: {
  problem: Problem
  onBack: () => void
  onConfirm: () => void
  onDismiss: () => void
  onSelectOffer: (offerId: string) => void
  onApproveFix: () => void
}) {
  const cat = categoryOf(problem.categoryKey)
  const winner = problem.offers.find((o) => o.id === problem.selectedOfferId)
  const held = pledgedTotal(problem.pledges)
  const isReview = problem.status === 'pending_imam'
  const isBidding = problem.status === 'bidding'
  const isApprove = problem.status === 'completed'
  const rankedOffers = [...problem.offers].sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0))

  return (
    <div className="flex min-h-full flex-col bg-ink-800">
      <AppHeader title="تفاصيل البلاغ" onBack={onBack} />
      <div className="flex-1 space-y-5 p-4">
        <PhotoTile problem={problem} className="aspect-video w-full" rounded="rounded-2xl" />

        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <SeverityBadge severity={problem.severity} />
            <StatusBadge status={problem.status} />
          </div>
          <h2 className="font-display text-xl font-extrabold text-white">{problem.title}</h2>
          <div className="mt-2 flex items-center gap-3">
            <MosqueLine problem={problem} showDistance={false} />
            <span className="font-body text-xs text-lav-400">· {problem.reportedByName}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-azure-400/20 bg-azure-500/10 p-4">
          <div className="mb-2 flex items-center gap-2">
            <AiPill>وصف الذكاء</AiPill>
            <span className="inline-flex items-center gap-1 font-body text-xs text-lav-300">
              <cat.icon size={13} /> {cat.label}
            </span>
          </div>
          <p className="font-body text-sm leading-relaxed text-lav-100">{problem.description}</p>
        </div>

        {isReview && (
          <div className="flex items-center gap-2 rounded-xl bg-white/5 p-3 font-body text-xs text-lav-200">
            <Sparkles size={14} className="shrink-0 text-teal-300" />
            فحص التكرار: <span className="font-bold text-teal-200">بلاغ فريد</span> — لا يوجد بلاغ مطابق.
          </div>
        )}

        {isBidding && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-white">عروض المورّدين</span>
              <AiPill>رتّبها الذكاء</AiPill>
            </div>
            {rankedOffers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 p-6 text-center font-body text-sm text-lav-400">
                بانتظار عروض المورّدين…
              </div>
            ) : (
              rankedOffers.map((o, i) => (
                <div
                  key={o.id}
                  className={`rounded-2xl border p-3 ${i === 0 ? 'border-teal-400/40 bg-teal-400/10' : 'border-white/8 bg-white/[0.04]'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black tnum ${i === 0 ? 'bg-teal-400 text-ink-900' : 'bg-white/10 text-lav-200'}`}>
                        {i + 1}
                      </span>
                      <div>
                        <div className="font-display text-sm font-bold text-white">{o.vendorName}</div>
                        <Stars rating={o.rating} size={12} />
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="font-display font-black text-white tnum">{sar(o.price)}</div>
                      <div className="font-body text-[11px] text-lav-300 tnum">{o.etaDays} أيام</div>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${i === 0 ? 'bg-teal-400' : 'bg-azure-400/60'}`}
                        style={{ width: `${o.aiScore ?? 0}%` }}
                      />
                    </div>
                    <span className="font-body text-xs font-bold text-teal-200 tnum">{o.aiScore}٪</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    {i === 0 ? <AiPill>توصية الذكاء</AiPill> : <span className="font-body text-[11px] text-lav-400">عرض بديل</span>}
                    <button
                      onClick={() => onSelectOffer(o.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-azure-500 px-4 py-2 font-display text-sm font-bold text-white transition hover:bg-azure-400 active:scale-95"
                    >
                      <Check size={15} /> اختيار هذا العرض
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* winning offer (for approve / tracking) */}
        {winner && (
          <div className="rounded-2xl border border-teal-400/20 bg-teal-400/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Trophy size={16} className="text-teal-300" />
              <span className="font-display text-sm font-bold text-white">العرض المختار (اختاره الإمام)</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-display font-bold text-white">{winner.vendorName}</div>
                <div className="mt-1"><Stars rating={winner.rating} /></div>
              </div>
              <div className="text-left">
                <div className="font-display text-xl font-black text-teal-200 tnum">{sar(winner.price)}</div>
                <div className="font-body text-xs text-lav-300 tnum">خلال {winner.etaDays} أيام</div>
              </div>
            </div>
          </div>
        )}

        {isApprove && (
          <div className="grid grid-cols-2 gap-3">
            <Stat icon={Users} label="عدد المتبرّعين" value={`${problem.pledges.length}`} />
            <Stat icon={Wallet} label="المبلغ المحجوز" value={sar(held)} />
          </div>
        )}

        {!isReview && !isApprove && !isBidding && (
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center gap-2">
              <ClipboardList size={16} className="text-lav-200" />
              <span className="font-display text-sm font-bold text-white">مسار المشكلة</span>
            </div>
            <LifecycleStepper status={problem.status} dense />
          </div>
        )}
      </div>

      {/* action bar */}
      {(isReview || isApprove) && (
        <div className="sticky bottom-0 z-20 border-t border-white/10 bg-ink-900/95 p-4 backdrop-blur-xl">
          {isReview ? (
            <div className="flex gap-3">
              <button
                onClick={onDismiss}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-3 font-display font-bold text-lav-200 transition active:scale-95"
              >
                <X size={18} /> صرف النظر
              </button>
              <button onClick={onConfirm} className="btn-primary flex-1">
                <Check size={18} /> اعتماد البلاغ
              </button>
            </div>
          ) : (
            <button
              onClick={onApproveFix}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-teal-500 to-emerald-500 py-3.5 font-display font-extrabold text-ink-900 transition active:scale-95"
            >
              <BadgeCheck size={20} /> اعتماد الإصلاح وصرف المبلغ
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function Stat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3">
      <Icon size={18} className="text-azure-300" />
      <div className="mt-2 font-display text-lg font-black text-white tnum">{value}</div>
      <div className="font-body text-xs text-lav-300">{label}</div>
    </div>
  )
}

function TabBtn({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean
  onClick: () => void
  count: number
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-2 font-display text-xs font-bold transition ${
        active ? 'bg-gold-500/20 text-gold-300 ring-1 ring-gold-500/40' : 'bg-white/5 text-lav-300'
      }`}
    >
      {children}
      {count > 0 && (
        <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] tnum ${active ? 'bg-gold-500/40 text-white' : 'bg-white/10 text-lav-200'}`}>
          {count}
        </span>
      )}
    </button>
  )
}
