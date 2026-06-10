import { useState, type ReactNode } from 'react'
import {
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Lock,
  Trophy,
  CheckCircle2,
  Heart,
  Navigation,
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
import { IssueImage } from '../components/IssueImage'
import { sar, pledgedTotal } from '../lib/format'
import { mosqueOf, useStore } from '../store/store'
import type { Problem } from '../store/types'

const DONABLE = ['funding', 'in_progress', 'completed', 'approved']
const QUICK = [100, 300, 500, 1000]

type Tab = 'browse' | 'mine'

export function RoleDonor() {
  const { problems, pledge } = useStore()
  const [tab, setTab] = useState<Tab>('browse')
  const [openId, setOpenId] = useState<string | null>(null)

  const browse = problems
    .filter((p) => DONABLE.includes(p.status) && p.fundingGoal)
    .sort((a, b) => mosqueOf(a.mosqueId).distanceKm - mosqueOf(b.mosqueId).distanceKm)
  const mine = problems.filter((p) => p.pledges.some((pl) => pl.donorName === 'أنت'))

  const open = openId ? problems.find((p) => p.id === openId) : undefined
  if (open) {
    return <DonorDetail problem={open} onBack={() => setOpenId(null)} onPledge={(amt) => pledge(open.id, 'أنت', amt)} />
  }

  const current = tab === 'browse' ? browse : mine
  return (
    <div className="min-h-full bg-ink-800 pb-8">
      <AppHeader
        title="مرسى"
        subtitle="تبرّعات قرب موقعك"
        right={
          <div className="grid h-10 w-10 place-items-center rounded-full bg-rose-400/15 ring-1 ring-rose-400/40">
            <HeartHandshake size={20} className="text-rose-300" />
          </div>
        }
      />

      <div className="sticky top-[57px] z-10 flex gap-1 bg-ink-800/90 px-4 py-3 backdrop-blur">
        <TabBtn active={tab === 'browse'} onClick={() => setTab('browse')}>
          المشاكل القريبة
        </TabBtn>
        <TabBtn active={tab === 'mine'} onClick={() => setTab('mine')} count={mine.length}>
          تبرّعاتي
        </TabBtn>
      </div>

      <div className="space-y-3 p-4">
        {tab === 'browse' && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-400/10 p-3 font-body text-xs text-lav-200">
            <Navigation size={14} className="shrink-0 text-rose-300" />
            مرتّبة حسب الأقرب إلى موقعك — حي الياسمين، الرياض.
          </div>
        )}

        {current.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center font-body text-sm text-lav-400">
            {tab === 'browse' ? 'لا توجد مشاكل مفتوحة للتبرّع' : 'لم تتبرّع بعد'}
          </div>
        )}

        {current.map((p) => {
          const held = pledgedTotal(p.pledges)
          const goal = p.fundingGoal ?? 1
          const m = mosqueOf(p.mosqueId)
          return (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className="block w-full overflow-hidden rounded-3xl border border-white/8 bg-white/[0.04] text-right transition hover:bg-white/[0.07] active:scale-[0.99]"
            >
              <div className="relative">
                {p.status === 'approved' ? (
                  <IssueImage categoryKey={p.categoryKey} variant="fixed" className="h-32 w-full" />
                ) : (
                  <PhotoTile problem={p} className="h-32 w-full" rounded="rounded-none" />
                )}
                <div className="absolute right-3 top-3 flex gap-2">
                  <SeverityBadge severity={p.severity} />
                </div>
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 font-body text-xs font-bold text-white backdrop-blur tnum">
                  <MapPin size={12} className="text-rose-300" /> {m.distanceKm} كم
                </div>
              </div>
              <div className="space-y-3 p-4">
                <div>
                  <div className="font-display font-bold text-white">{p.title}</div>
                  <div className="mt-1 font-body text-xs text-lav-300">{m.name} · {m.district}</div>
                </div>
                {p.status === 'approved' ? (
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-display text-xs font-bold text-emerald-200">
                    <CheckCircle2 size={14} /> تمّ الإصلاح
                  </div>
                ) : (
                  <>
                    <ProgressBar value={held} goal={goal} />
                    <div className="flex items-center justify-between font-body text-xs">
                      <span className="font-bold text-teal-200 tnum">{sar(held)}</span>
                      <span className="text-lav-300 tnum">من {sar(goal)}</span>
                    </div>
                  </>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function DonorDetail({
  problem,
  onBack,
  onPledge,
}: {
  problem: Problem
  onBack: () => void
  onPledge: (amount: number) => void
}) {
  const cat = categoryOf(problem.categoryKey)
  const winner = problem.offers.find((o) => o.id === problem.selectedOfferId)
  const held = pledgedTotal(problem.pledges)
  const goal = problem.fundingGoal ?? 1
  const [amount, setAmount] = useState(300)
  const [justPledged, setJustPledged] = useState<number | null>(null)
  const charged = problem.status === 'approved'
  const myPledge = problem.pledges
    .filter((p) => p.donorName === 'أنت')
    .reduce((a, p) => a + p.amount, 0)

  function doPledge() {
    onPledge(amount)
    setJustPledged(amount)
  }

  return (
    <div className="flex min-h-full flex-col bg-ink-800">
      <AppHeader title="تفاصيل المشكلة" onBack={onBack} />
      <div className="flex-1 space-y-5 p-4">
        <PhotoTile problem={problem} className="aspect-video w-full" />

        <div>
          <div className="mb-2 flex items-center gap-2">
            <SeverityBadge severity={problem.severity} />
            <StatusBadge status={problem.status} />
          </div>
          <h2 className="font-display text-xl font-extrabold text-white">{problem.title}</h2>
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

        {/* funding box */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
          {winner && (
            <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
              <div className="flex items-center gap-2">
                <Trophy size={15} className="text-teal-300" />
                <div>
                  <div className="font-display text-sm font-bold text-white">{winner.vendorName}</div>
                  <Stars rating={winner.rating} size={12} />
                </div>
              </div>
              <div className="text-left">
                <div className="font-body text-[11px] text-lav-300">قيمة الإصلاح</div>
                <div className="font-display text-lg font-black text-teal-200 tnum">{sar(goal)}</div>
              </div>
            </div>
          )}
          <ProgressBar value={held} goal={goal} />
          <div className="mt-2 flex items-center justify-between font-body text-sm">
            <span className="font-bold text-teal-200 tnum">{sar(held)}</span>
            <span className="text-lav-300 tnum">من {sar(goal)}</span>
          </div>
        </div>

        {/* the key promise */}
        {!charged && (
          <div className="flex items-start gap-3 rounded-2xl border border-gold-500/25 bg-gold-500/10 p-4">
            <Lock size={20} className="mt-0.5 shrink-0 text-gold-400" />
            <p className="font-body text-sm leading-relaxed text-lav-100">
              مبلغ تبرّعك <span className="font-bold text-gold-300">يُحجز ولا يُخصم</span> من بطاقتك الآن.
              لا يُصرف للمورّد إلّا بعد إتمام الإصلاح واعتماد الإمام له.
            </p>
          </div>
        )}

        {charged ? (
          <div className="space-y-4">
            <div className="rounded-3xl border border-emerald-400/30 bg-emerald-500/15 p-5 text-center">
              <div className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-full bg-emerald-400/20">
                <CheckCircle2 size={28} className="text-emerald-300" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-white">تمّ إصلاح المشكلة بحمد الله</h3>
              <p className="mt-1 font-body text-sm leading-relaxed text-lav-200">
                شكرًا لك — ساهمتَ في عمارة {mosqueOf(problem.mosqueId).name}. خُصم تبرّعك بعد اعتماد الإمام للإصلاح.
              </p>
            </div>

            {/* before / after */}
            <div>
              <div className="mb-2 font-display text-sm font-bold text-white">قبل وبعد الإصلاح</div>
              <div className="grid grid-cols-2 gap-3">
                <figure>
                  <div className="relative overflow-hidden rounded-2xl">
                    <IssueImage categoryKey={problem.categoryKey} className="aspect-[4/3] w-full" />
                    <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-bold text-rose-100 backdrop-blur">
                      قبل
                    </span>
                  </div>
                </figure>
                <figure>
                  <div className="relative overflow-hidden rounded-2xl">
                    <IssueImage categoryKey={problem.categoryKey} variant="fixed" className="aspect-[4/3] w-full" />
                    <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-bold text-emerald-100 backdrop-blur">
                      بعد
                    </span>
                  </div>
                </figure>
              </div>
            </div>

            {myPledge > 0 && (
              <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                <span className="font-body text-sm text-lav-200">تبرّعك (تمّ خصمه)</span>
                <span className="font-display text-lg font-black text-emerald-200 tnum">{sar(myPledge)}</span>
              </div>
            )}
          </div>
        ) : justPledged ? (
          <div className="rounded-2xl border border-teal-400/30 bg-teal-400/15 p-4 text-center animate-fade-up">
            <div className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-full bg-teal-400/20">
              <ShieldCheck size={26} className="text-teal-300" />
            </div>
            <div className="font-display font-extrabold text-white tnum">تمّ حجز {sar(justPledged)}</div>
            <p className="mt-1 font-body text-sm text-lav-200">
              مبلغك محجوز بأمان — سنخصمه ونُشعرك فور اعتماد الإمام للإصلاح.
            </p>
          </div>
        ) : null}
      </div>

      {/* pledge bar */}
      {!charged && (
        <div className="sticky bottom-0 z-20 border-t border-white/10 bg-ink-900/95 p-4 backdrop-blur-xl">
          <div className="mb-3 flex gap-2">
            {QUICK.map((q) => (
              <button
                key={q}
                onClick={() => setAmount(q)}
                className={`flex-1 rounded-xl py-2 font-display text-sm font-bold tnum transition ${
                  amount === q ? 'bg-rose-400 text-ink-900' : 'bg-white/8 text-lav-200'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
          <button
            onClick={doPledge}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-rose-400 to-fuchsia-500 py-3.5 font-display font-extrabold text-ink-900 transition active:scale-95"
          >
            <Heart size={18} className="fill-ink-900" /> تبرّع بـ {sar(amount)} (محجوز)
          </button>
        </div>
      )}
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
  count?: number
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-2 font-display text-xs font-bold transition ${
        active ? 'bg-rose-400/20 text-rose-200 ring-1 ring-rose-400/40' : 'bg-white/5 text-lav-300'
      }`}
    >
      {children}
      {count != null && count > 0 && (
        <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] tnum ${active ? 'bg-rose-400/40 text-white' : 'bg-white/10 text-lav-200'}`}>
          {count}
        </span>
      )}
    </button>
  )
}
