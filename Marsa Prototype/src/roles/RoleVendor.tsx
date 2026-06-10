import { useState, type ReactNode } from 'react'
import {
  Hammer,
  Sparkles,
  Trophy,
  Minus,
  Plus,
  Send,
  PlayCircle,
  CheckCircle2,
  Wallet,
  PartyPopper,
} from 'lucide-react'
import {
  AppHeader,
  AiPill,
  SeverityBadge,
  StatusBadge,
  PhotoTile,
  MosqueLine,
  Stars,
  ProgressBar,
} from '../components/ui'
import { categoryOf } from '../lib/categories'
import { sar, pledgedTotal } from '../lib/format'
import { useStore } from '../store/store'
import type { Offer, Problem } from '../store/types'

// The vendor persona using this app
const VENDOR = { name: 'مؤسسة إتقان للصيانة', rating: 4.8, jobsDone: 212 }

type Tab = 'open' | 'mine'
type Nav = { screen: 'list' } | { screen: 'bid'; id: string } | { screen: 'ranking'; id: string } | { screen: 'job'; id: string }

export function RoleVendor() {
  const { problems, vendorBid, vendorStart, vendorComplete } = useStore()
  const [tab, setTab] = useState<Tab>('open')
  const [nav, setNav] = useState<Nav>({ screen: 'list' })

  const myName = VENDOR.name
  const didBid = (p: Problem) => p.offers.some((o) => o.vendorName === myName)
  const open = problems.filter((p) => p.status === 'bidding')
  const mine = problems.filter(
    (p) =>
      p.offers.find((o) => o.id === p.selectedOfferId)?.vendorName === myName &&
      ['offer_selected', 'funding', 'in_progress', 'completed', 'approved'].includes(p.status),
  )

  const byId = (id: string) => problems.find((p) => p.id === id)

  // ---- bid screen ----
  if (nav.screen === 'bid') {
    const p = byId(nav.id)!
    return (
      <BidScreen
        problem={p}
        onBack={() => setNav({ screen: 'list' })}
        onSubmit={(price, eta) => {
          vendorBid(p.id, {
            vendorName: VENDOR.name,
            rating: VENDOR.rating,
            jobsDone: VENDOR.jobsDone,
            price,
            etaDays: eta,
          })
          setNav({ screen: 'ranking', id: p.id })
        }}
      />
    )
  }

  // ---- ranking screen ----
  if (nav.screen === 'ranking') {
    const p = byId(nav.id)!
    return (
      <RankingScreen problem={p} myName={myName} onBack={() => setNav({ screen: 'list' })} />
    )
  }

  // ---- job screen ----
  if (nav.screen === 'job') {
    const p = byId(nav.id)!
    return (
      <JobScreen
        problem={p}
        onBack={() => setNav({ screen: 'list' })}
        onStart={() => vendorStart(p.id)}
        onComplete={() => vendorComplete(p.id)}
      />
    )
  }

  // ---- list ----
  const current = tab === 'open' ? open : mine
  return (
    <div className="min-h-full bg-ink-800 pb-8">
      <AppHeader
        title="مرسى للمورّدين"
        subtitle={VENDOR.name}
        right={
          <div className="rounded-full bg-teal-400/15 px-2.5 py-1">
            <Stars rating={VENDOR.rating} />
          </div>
        }
      />

      <div className="sticky top-[57px] z-10 flex gap-1 bg-ink-800/90 px-4 py-3 backdrop-blur">
        <TabBtn active={tab === 'open'} onClick={() => setTab('open')} count={open.length}>
          فرص قريبة
        </TabBtn>
        <TabBtn active={tab === 'mine'} onClick={() => setTab('mine')} count={mine.length}>
          أعمالي
        </TabBtn>
      </div>

      <div className="space-y-3 p-4">
        {current.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center font-body text-sm text-lav-400">
            {tab === 'open' ? 'لا توجد فرص مفتوحة حاليًا' : 'لا توجد أعمال بعد'}
          </div>
        )}

        {tab === 'open' &&
          open.map((p) => {
            const mine = didBid(p)
            return (
              <button
                key={p.id}
                onClick={() => setNav(mine ? { screen: 'ranking', id: p.id } : { screen: 'bid', id: p.id })}
                className="flex w-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-right transition hover:bg-white/[0.07]"
              >
                <PhotoTile problem={p} className="h-16 w-16 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <SeverityBadge severity={p.severity} />
                    <span className="font-body text-[11px] text-lav-300 tnum">{p.offers.length} عروض</span>
                  </div>
                  <div className="truncate font-display text-sm font-bold text-white">{p.title}</div>
                  <div className="mt-1"><MosqueLine problem={p} /></div>
                </div>
                <span
                  className={`shrink-0 rounded-xl px-3 py-2 font-display text-xs font-bold ${
                    mine ? 'bg-white/10 text-lav-200' : 'bg-azure-500 text-white'
                  }`}
                >
                  {mine ? 'الترتيب' : 'قدّم عرض'}
                </span>
              </button>
            )
          })}

        {tab === 'mine' &&
          mine.map((p) => (
            <button
              key={p.id}
              onClick={() => setNav({ screen: 'job', id: p.id })}
              className="flex w-full items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-right transition hover:bg-white/[0.07]"
            >
              <PhotoTile problem={p} className="h-16 w-16 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="mb-1"><StatusBadge status={p.status} /></div>
                <div className="truncate font-display text-sm font-bold text-white">{p.title}</div>
                <div className="mt-1"><MosqueLine problem={p} showDistance={false} /></div>
              </div>
              <span className="shrink-0 font-display text-sm font-black text-teal-200 tnum">
                {sar(p.fundingGoal ?? 0)}
              </span>
            </button>
          ))}
      </div>
    </div>
  )
}

function BidScreen({
  problem,
  onBack,
  onSubmit,
}: {
  problem: Problem
  onBack: () => void
  onSubmit: (price: number, eta: number) => void
}) {
  const cat = categoryOf(problem.categoryKey)
  const [price, setPrice] = useState(1500)
  const [eta, setEta] = useState(3)
  return (
    <div className="flex min-h-full flex-col bg-ink-800">
      <AppHeader title="تقديم عرض" onBack={onBack} />
      <div className="flex-1 space-y-5 p-4">
        <PhotoTile problem={problem} className="aspect-video w-full" />
        <div>
          <div className="mb-2"><SeverityBadge severity={problem.severity} /></div>
          <h2 className="font-display text-lg font-extrabold text-white">{problem.title}</h2>
          <div className="mt-2"><MosqueLine problem={problem} /></div>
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

        <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
          <label className="font-display text-sm font-bold text-lav-100">سعر العرض (شامل المواد)</label>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-ink-900/60 p-2">
            <button onClick={() => setPrice((v) => Math.max(200, v - 100))} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white">
              <Minus size={18} />
            </button>
            <div className="text-center">
              <div className="font-display text-2xl font-black text-white tnum">{sar(price)}</div>
            </div>
            <button onClick={() => setPrice((v) => v + 100)} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white">
              <Plus size={18} />
            </button>
          </div>

          <label className="mt-5 block font-display text-sm font-bold text-lav-100">مدّة التنفيذ (أيام)</label>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-ink-900/60 p-2">
            <button onClick={() => setEta((v) => Math.max(1, v - 1))} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white">
              <Minus size={18} />
            </button>
            <div className="font-display text-2xl font-black text-white tnum">{eta} أيام</div>
            <button onClick={() => setEta((v) => v + 1)} className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-white">
              <Plus size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-20 border-t border-white/10 bg-ink-900/95 p-4 backdrop-blur-xl">
        <button onClick={() => onSubmit(price, eta)} className="btn-primary w-full">
          <Send size={18} /> إرسال العرض
        </button>
      </div>
    </div>
  )
}

function RankingScreen({
  problem,
  myName,
  onBack,
}: {
  problem: Problem
  myName: string
  onBack: () => void
}) {
  const selected = !!problem.selectedOfferId
  const ranked = [...problem.offers].sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0))
  const winner = ranked.find((o) => o.id === problem.selectedOfferId)
  const iWon = winner?.vendorName === myName

  return (
    <div className="min-h-full bg-ink-800 pb-8">
      <AppHeader title="ترتيب العروض" subtitle={problem.title} onBack={onBack} />
      <div className="space-y-4 p-4">
        {!selected ? (
          <div className="rounded-2xl border border-azure-400/20 bg-azure-500/10 p-4 text-center">
            <Sparkles size={26} className="mx-auto text-teal-300" />
            <p className="mt-2 font-body text-sm text-lav-100">
              تمّ استلام عرضك. رتّب ذكاء مرسى العروض حسب <span className="font-bold text-teal-200">السعر والتقييم</span> —
              و<span className="font-bold text-teal-200">الإمام يختار</span> العرض الأنسب.
            </p>
          </div>
        ) : (
          <div
            className={`rounded-2xl border p-4 text-center ${
              iWon ? 'border-teal-400/30 bg-teal-400/15' : 'border-white/10 bg-white/5'
            }`}
          >
            {iWon ? (
              <>
                <PartyPopper size={28} className="mx-auto text-teal-300" />
                <p className="mt-2 font-display font-extrabold text-white">مبروك! اختار الإمام عرضك</p>
                <p className="font-body text-xs text-lav-200">سيُفتح البلاغ لتبرّعات المتبرّعين بقيمة عرضك.</p>
              </>
            ) : (
              <p className="font-body text-sm text-lav-200">تمّ اختيار عرض آخر هذه المرة.</p>
            )}
          </div>
        )}

        <div className="space-y-2.5">
          {ranked.map((o, i) => (
            <OfferRow key={o.id} offer={o} rank={i + 1} mine={o.vendorName === myName} isWinner={o.id === problem.selectedOfferId} revealed />
          ))}
        </div>

        {!selected && (
          <p className="rounded-xl bg-white/5 p-3 text-center font-body text-xs text-lav-300">
            رتّبها الذكاء من الأفضل إلى الأقل — القرار النهائي للإمام.
          </p>
        )}
      </div>
    </div>
  )
}

function OfferRow({
  offer,
  rank,
  mine,
  isWinner,
  revealed,
}: {
  offer: Offer
  rank: number
  mine: boolean
  isWinner: boolean
  revealed: boolean
}) {
  return (
    <div
      className={`rounded-2xl border p-3 ${
        isWinner ? 'border-teal-400/40 bg-teal-400/10' : 'border-white/8 bg-white/[0.04]'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black tnum ${
              isWinner ? 'bg-teal-400 text-ink-900' : 'bg-white/10 text-lav-200'
            }`}
          >
            {rank}
          </span>
          <div>
            <div className="flex items-center gap-1.5 font-display text-sm font-bold text-white">
              {offer.vendorName}
              {mine && <span className="rounded bg-azure-500/30 px-1.5 py-0.5 text-[10px] text-azure-200">عرضك</span>}
              {isWinner && <Trophy size={13} className="text-teal-300" />}
            </div>
            <div className="mt-0.5"><Stars rating={offer.rating} size={12} /></div>
          </div>
        </div>
        <div className="text-left">
          <div className="font-display font-black text-white tnum">{sar(offer.price)}</div>
          <div className="font-body text-[11px] text-lav-300 tnum">{offer.etaDays} أيام</div>
        </div>
      </div>
      {revealed && (
        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full ${isWinner ? 'bg-teal-400' : 'bg-azure-400/60'}`}
              style={{ width: `${offer.aiScore ?? 0}%` }}
            />
          </div>
          <span className="font-body text-xs font-bold text-teal-200 tnum">{offer.aiScore}٪</span>
        </div>
      )}
    </div>
  )
}

function JobScreen({
  problem,
  onBack,
  onStart,
  onComplete,
}: {
  problem: Problem
  onBack: () => void
  onStart: () => void
  onComplete: () => void
}) {
  const winner = problem.offers.find((o) => o.id === problem.selectedOfferId)
  const held = pledgedTotal(problem.pledges)
  const goal = problem.fundingGoal ?? 0
  const funded = held >= goal

  return (
    <div className="flex min-h-full flex-col bg-ink-800">
      <AppHeader title="تفاصيل العمل" onBack={onBack} />
      <div className="flex-1 space-y-5 p-4">
        <PhotoTile problem={problem} className="aspect-video w-full" />
        <div>
          <div className="mb-2"><StatusBadge status={problem.status} /></div>
          <h2 className="font-display text-lg font-extrabold text-white">{problem.title}</h2>
          <div className="mt-2"><MosqueLine problem={problem} /></div>
        </div>

        <div className="rounded-2xl border border-teal-400/20 bg-teal-400/10 p-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold text-white">قيمة العقد</span>
            <span className="font-display text-xl font-black text-teal-200 tnum">{sar(goal)}</span>
          </div>
        </div>

        {/* funding state */}
        {(problem.status === 'funding' || problem.status === 'offer_selected') && (
          <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
            <div className="mb-3 font-display text-sm font-bold text-white">اكتمال تبرّعات المتبرّعين</div>
            <ProgressBar value={held} goal={goal} />
            <p className="mt-3 font-body text-xs text-lav-300">
              {funded ? 'اكتمل المبلغ — يمكنك بدء العمل.' : 'يُجمع المبلغ من المتبرّعين (محجوز) قبل الصرف.'}
            </p>
          </div>
        )}

        {problem.status === 'approved' && (
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 p-4">
            <Wallet size={24} className="text-emerald-300" />
            <div>
              <div className="font-display font-extrabold text-white">تمّ استلام المبلغ</div>
              <div className="font-body text-xs text-lav-200 tnum">{sar(goal)} — بعد اعتماد الإمام للإصلاح</div>
            </div>
          </div>
        )}

        {winner && (
          <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] p-3">
            <span className="font-body text-sm text-lav-200">مدّة التنفيذ المتّفقة</span>
            <span className="font-display font-bold text-white tnum">{winner.etaDays} أيام</span>
          </div>
        )}
      </div>

      {/* actions */}
      {(problem.status === 'funding' || problem.status === 'offer_selected') && (
        <ActionBar>
          <button onClick={onStart} className="btn-primary w-full">
            <PlayCircle size={18} /> بدء العمل
          </button>
        </ActionBar>
      )}
      {problem.status === 'in_progress' && (
        <ActionBar>
          <button
            onClick={onComplete}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-teal-500 to-emerald-500 py-3.5 font-display font-extrabold text-ink-900 transition active:scale-95"
          >
            <CheckCircle2 size={20} /> إنهاء العمل وطلب الاعتماد
          </button>
        </ActionBar>
      )}
      {problem.status === 'completed' && (
        <ActionBar>
          <div className="w-full rounded-2xl bg-amber-400/15 py-3 text-center font-display text-sm font-bold text-amber-100">
            بانتظار اعتماد الإمام للإصلاح
          </div>
        </ActionBar>
      )}
    </div>
  )
}

function ActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 z-20 border-t border-white/10 bg-ink-900/95 p-4 backdrop-blur-xl">
      {children}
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
        active ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-400/40' : 'bg-white/5 text-lav-300'
      }`}
    >
      {children}
      {count > 0 && (
        <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] tnum ${active ? 'bg-teal-400/40 text-white' : 'bg-white/10 text-lav-200'}`}>
          {count}
        </span>
      )}
    </button>
  )
}
