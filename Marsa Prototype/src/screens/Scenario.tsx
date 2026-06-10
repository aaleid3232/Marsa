import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Camera,
  Sparkles,
  ShieldCheck,
  Hammer,
  HeartHandshake,
  ArrowRight,
  ArrowLeft,
  X,
  Check,
  GitMerge,
  Trophy,
  Lock,
  CheckCircle2,
  PlayCircle,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { PhoneFrame } from '../components/PhoneFrame'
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
import { LifecycleStepper, STAGES } from '../components/Lifecycle'
import { IssueImage } from '../components/IssueImage'
import { categoryOf } from '../lib/categories'
import { sar, rankOffers } from '../lib/format'
import type { Offer, Problem, Status } from '../store/types'

// ---- the one problem the scenario follows ----
const OFFERS: Offer[] = rankOffers([
  { id: 'so1', vendorId: 'sv1', vendorName: 'مؤسسة إتقان للصيانة', rating: 4.8, jobsDone: 212, price: 1550, etaDays: 3 },
  { id: 'so2', vendorId: 'sv2', vendorName: 'شركة البنيان', rating: 4.5, jobsDone: 96, price: 1500, etaDays: 5 },
  { id: 'so3', vendorId: 'sv3', vendorName: 'ورشة الإحسان', rating: 4.0, jobsDone: 41, price: 1450, etaDays: 6 },
])
const WINNER = OFFERS[0]

const BASE: Problem = {
  id: 'scenario',
  title: 'تسرّب مياه أسفل مغاسل الوضوء',
  description:
    'تجمّع مياه مستمر أسفل مغاسل الوضوء نتيجة تسريب في وصلة الصرف، مع تلف في البلاط المجاور وخطر الانزلاق على المصلّين.',
  categoryKey: 'plumbing',
  severity: 'high',
  status: 'pending_imam',
  mosqueId: 'm1',
  reportedByName: 'عبدالله الأحمدي',
  createdAtLabel: 'الآن',
  offers: OFFERS,
  selectedOfferId: WINNER.id,
  fundingGoal: WINNER.price,
  pledges: [
    { id: 'p1', donorName: 'متبرّع', amount: 500, charged: false },
    { id: 'p2', donorName: 'متبرّع', amount: 400, charged: false },
    { id: 'p3', donorName: 'أنت', amount: 250, charged: false },
    { id: 'p4', donorName: 'فيصل ا.', amount: 400, charged: false },
  ],
}

interface Step {
  title: string
  narration: string
  roleLabel: string
  roleIcon: LucideIcon
  accent: string
  status: Status // drives the lifecycle stepper
}

const STEPS: Step[] = [
  { title: 'بلاغ المُصلّي', narration: 'يلتقط أحد المصلّين صورة للمشكلة، ويكتب ذكاء مرسى وصفًا دقيقًا وتصنيفًا ومستوى خطورة تلقائيًا.', roleLabel: 'المُصلّي', roleIcon: Camera, accent: 'text-azure-300', status: 'reported' },
  { title: 'فلترة التكرار', narration: 'قبل وصول البلاغ للإمام، يقارنه الذكاء بالبلاغات السابقة ويدمج المكرّر — هنا البلاغ فريد فيُمرَّر للاعتماد.', roleLabel: 'ذكاء مرسى', roleIcon: Sparkles, accent: 'text-teal-300', status: 'pending_imam' },
  { title: 'اعتماد الإمام', narration: 'يستعرض الإمام البلاغ الفريد ويؤكّد أنه مشكلة حقيقية، فيُبثّ تلقائيًا إلى المورّدين المعتمدين قرب المسجد.', roleLabel: 'الإمام / المؤذّن', roleIcon: ShieldCheck, accent: 'text-gold-400', status: 'pending_imam' },
  { title: 'عروض المورّدين', narration: 'يصل الإشعار للمورّدين، فيقدّم كلٌّ منهم عرض سعرٍ ومدّة تنفيذ للمشكلة نفسها.', roleLabel: 'المورّدون', roleIcon: Hammer, accent: 'text-teal-300', status: 'bidding' },
  { title: 'ترتيب العروض واختيار الإمام', narration: 'يرتّب الذكاء العروض من الأفضل إلى الأقل (سعر + تقييم)، ثم يختار الإمام العرض الأنسب — والتوصية دائمًا مع العرض الأول.', roleLabel: 'الذكاء يرتّب → الإمام يختار', roleIcon: ShieldCheck, accent: 'text-gold-400', status: 'bidding' },
  { title: 'تبرّع المتبرّعين', narration: 'يُنشر البلاغ للمتبرّعين مرتّبًا بالأقرب، ويتبرّعون — والمبلغ يُحجز ولا يُخصم من بطاقاتهم بعد.', roleLabel: 'المتبرّع', roleIcon: HeartHandshake, accent: 'text-rose-300', status: 'funding' },
  { title: 'تنفيذ الإصلاح', narration: 'يبدأ المورّد الفائز العمل وينهيه، ثم يرفع طلب اعتماد الإصلاح إلى الإمام.', roleLabel: 'المورّد الفائز', roleIcon: Hammer, accent: 'text-teal-300', status: 'in_progress' },
  { title: 'الاعتماد وصرف المبلغ', narration: 'يعتمد الإمام الإصلاح بعد التحقّق — وعندها فقط يُخصم المبلغ المحجوز من المتبرّعين ويُصرف للمورّد.', roleLabel: 'الإمام → المتبرّعون', roleIcon: Wallet, accent: 'text-emerald-300', status: 'approved' },
]

export function Scenario({ onExit }: { onExit: () => void }) {
  const [step, setStep] = useState(0)
  const s = STEPS[step]
  const last = STEPS.length - 1

  return (
    <div className="relative min-h-[calc(100vh-61px)] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 marsa-pattern opacity-[0.05]" />
      <div className="pointer-events-none absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-azure-500/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-[420px_1fr]">
        {/* phone */}
        <div className="flex justify-center">
          <PhoneFrame caption={s.roleLabel} accent={s.accent}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="min-h-full"
              >
                <Scene step={step} />
              </motion.div>
            </AnimatePresence>
          </PhoneFrame>
        </div>

        {/* narration */}
        <div>
          <button onClick={onExit} className="mb-6 inline-flex items-center gap-2 font-body text-sm text-lav-300 transition hover:text-white">
            <X size={16} /> إنهاء الجولة
          </button>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5">
            <span className="font-body text-xs text-lav-300 tnum">الخطوة {step + 1} من {STEPS.length}</span>
          </div>

          <div className={`mb-2 inline-flex items-center gap-2 font-display text-sm font-bold ${s.accent}`}>
            <s.roleIcon size={16} /> {s.roleLabel}
          </div>
          <h2 className="font-display text-4xl font-black leading-tight text-white">{s.title}</h2>
          <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-lav-200">{s.narration}</p>

          {/* mini lifecycle */}
          <div className="mt-8 max-w-md rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <LifecycleStepper status={s.status} dense />
          </div>

          {/* controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              onClick={() => setStep((v) => Math.max(0, v - 1))}
              disabled={step === 0}
              className="btn-ghost disabled:opacity-40"
            >
              <ArrowRight size={18} /> السابق
            </button>
            {step < last ? (
              <button onClick={() => setStep((v) => v + 1)} className="btn-primary">
                الخطوة التالية <ArrowLeft size={18} />
              </button>
            ) : (
              <button onClick={onExit} className="btn-primary">
                <Check size={18} /> إنهاء الجولة
              </button>
            )}
          </div>

          {/* step dots */}
          <div className="mt-6 flex gap-1.5">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`h-1.5 rounded-full transition-all ${i === step ? 'w-8 bg-azure-400' : 'w-3 bg-white/15'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ---- per-step phone scenes ----
function Scene({ step }: { step: number }) {
  const cat = categoryOf(BASE.categoryKey)
  const held = BASE.pledges.reduce((a, p) => a + p.amount, 0)
  const goal = BASE.fundingGoal ?? 1

  // STEP 0 — AI description
  if (step === 0) {
    return (
      <div className="min-h-full bg-ink-800 pb-6">
        <AppHeader title="وصف المشكلة" subtitle="من إنشاء الذكاء" />
        <div className="space-y-4 p-4">
          <div className="aspect-video overflow-hidden rounded-2xl">
            <IssueImage categoryKey={BASE.categoryKey} className="h-full w-full" />
          </div>
          <div className="flex items-center gap-2"><SeverityBadge severity={BASE.severity} /><AiPill>تحليل تلقائي</AiPill></div>
          <h3 className="font-display text-lg font-extrabold text-white">{BASE.title}</h3>
          <div className="rounded-2xl border border-azure-400/20 bg-azure-500/10 p-4">
            <span className="mb-2 inline-flex items-center gap-1 font-body text-xs text-lav-300"><cat.icon size={13} /> {cat.label}</span>
            <p className="font-body text-sm leading-relaxed text-lav-100">{BASE.description}</p>
          </div>
          <MosqueLine problem={BASE} />
        </div>
      </div>
    )
  }

  // STEP 1 — dedup unique
  if (step === 1) {
    return (
      <div className="min-h-full bg-ink-900 pb-6">
        <AppHeader title="فحص التكرار" />
        <div className="flex flex-col items-center gap-5 p-6 pt-10 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-teal-400/15">
            <GitMerge size={36} className="text-teal-300" />
          </div>
          <div>
            <h3 className="font-display text-xl font-extrabold text-white">بلاغ فريد</h3>
            <p className="mt-2 font-body text-sm text-lav-200">قارن الذكاء البلاغ بالبلاغات السابقة فلم يجد ما يطابقه — تمّ تمريره للإمام للاعتماد دون تكرار.</p>
          </div>
          <AiPill>منع التكرار على الإمام</AiPill>
          <div className="mt-2 w-full rounded-2xl border border-white/8 bg-white/[0.04] p-4 text-right">
            <div className="font-display font-bold text-white">{BASE.title}</div>
            <div className="mt-1"><MosqueLine problem={BASE} /></div>
          </div>
        </div>
      </div>
    )
  }

  // STEP 2 — imam confirm
  if (step === 2) {
    return (
      <div className="min-h-full bg-ink-800 pb-6">
        <AppHeader title="اعتماد البلاغ" subtitle="لوحة الإمام" />
        <div className="space-y-4 p-4">
          <PhotoTile problem={BASE} className="aspect-video w-full" />
          <div className="flex items-center gap-2"><SeverityBadge severity={BASE.severity} /><StatusBadge status="pending_imam" /></div>
          <h3 className="font-display text-lg font-extrabold text-white">{BASE.title}</h3>
          <div className="rounded-2xl border border-azure-400/20 bg-azure-500/10 p-4">
            <AiPill>وصف الذكاء</AiPill>
            <p className="mt-2 font-body text-sm leading-relaxed text-lav-100">{BASE.description}</p>
          </div>
          <div className="flex gap-3 pt-2">
            <div className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-3 font-display font-bold text-lav-300"><X size={18} /> صرف النظر</div>
            <div className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-azure-500 py-3 font-display font-bold text-white ring-4 ring-azure-500/25"><Check size={18} /> اعتماد</div>
          </div>
        </div>
      </div>
    )
  }

  // STEP 3 — offers in (not yet ranked) / STEP 4 — ranked + winner
  if (step === 3 || step === 4) {
    const revealed = step === 4
    const ranked = [...OFFERS].sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0))
    return (
      <div className="min-h-full bg-ink-800 pb-6">
        <AppHeader title={revealed ? 'اختيار الإمام' : 'عروض المورّدين'} subtitle={BASE.title} />
        <div className="space-y-3 p-4">
          {revealed && (
            <div className="rounded-2xl border border-teal-400/30 bg-teal-400/15 p-4 text-center">
              <Trophy size={26} className="mx-auto text-teal-300" />
              <p className="mt-2 font-display font-extrabold text-white">{WINNER.vendorName}</p>
              <p className="font-body text-xs text-lav-200">توصية الذكاء (#1) — واختاره الإمام</p>
            </div>
          )}
          {!revealed && (
            <p className="rounded-xl bg-azure-500/10 p-3 text-center font-body text-xs text-lav-200">
              <Sparkles size={13} className="ml-1 inline text-teal-300" /> 3 عروض — يرتّبها الذكاء للإمام
            </p>
          )}
          {ranked.map((o, i) => {
            const isWin = revealed && o.id === WINNER.id
            return (
              <div key={o.id} className={`rounded-2xl border p-3 ${isWin ? 'border-teal-400/40 bg-teal-400/10' : 'border-white/8 bg-white/[0.04]'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {revealed && <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black tnum ${isWin ? 'bg-teal-400 text-ink-900' : 'bg-white/10 text-lav-200'}`}>{i + 1}</span>}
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
                {revealed && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${isWin ? 'bg-teal-400' : 'bg-azure-400/60'}`} style={{ width: `${o.aiScore ?? 0}%` }} />
                    </div>
                    <span className="font-body text-xs font-bold text-teal-200 tnum">{o.aiScore}٪</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // STEP 5 — donor pledge (held)
  if (step === 5) {
    return (
      <div className="min-h-full bg-ink-800 pb-6">
        <AppHeader title="تبرّع المتبرّعين" subtitle={`مسجد النور · 0.4 كم`} />
        <div className="space-y-4 p-4">
          <PhotoTile problem={BASE} className="aspect-video w-full" />
          <h3 className="font-display text-lg font-extrabold text-white">{BASE.title}</h3>
          <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-white">{WINNER.vendorName}</span>
              <span className="font-display text-lg font-black text-teal-200 tnum">{sar(goal)}</span>
            </div>
            <ProgressBar value={held} goal={goal} />
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-gold-500/25 bg-gold-500/10 p-4">
            <Lock size={20} className="mt-0.5 shrink-0 text-gold-400" />
            <p className="font-body text-sm leading-relaxed text-lav-100">المبلغ <span className="font-bold text-gold-300">محجوز ولا يُخصم</span> — لا يُصرف إلا بعد إتمام الإصلاح واعتماد الإمام.</p>
          </div>
          <div className="rounded-2xl border border-teal-400/30 bg-teal-400/15 p-4 text-center">
            <ShieldCheck size={24} className="mx-auto text-teal-300" />
            <div className="mt-1 font-display font-extrabold text-white tnum">تمّ حجز 250 ﷼</div>
            <p className="font-body text-xs text-lav-200">سنخصمه فور اعتماد الإصلاح</p>
          </div>
        </div>
      </div>
    )
  }

  // STEP 6 — vendor working
  if (step === 6) {
    return (
      <div className="min-h-full bg-ink-800 pb-6">
        <AppHeader title="تنفيذ الإصلاح" subtitle={WINNER.vendorName} />
        <div className="space-y-4 p-4">
          <PhotoTile problem={BASE} className="aspect-video w-full" />
          <div><StatusBadge status="in_progress" /></div>
          <h3 className="font-display text-lg font-extrabold text-white">{BASE.title}</h3>
          <div className="rounded-2xl border border-teal-400/20 bg-teal-400/10 p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-white">قيمة العقد</span>
              <span className="font-display text-xl font-black text-teal-200 tnum">{sar(goal)}</span>
            </div>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 rounded-xl bg-white/5 p-3 font-body text-sm text-lav-100"><PlayCircle size={18} className="text-azure-300" /> تمّ بدء العمل</div>
            <div className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-teal-500 to-emerald-500 py-3 font-display font-extrabold text-ink-900"><CheckCircle2 size={18} /> إنهاء العمل وطلب الاعتماد</div>
          </div>
        </div>
      </div>
    )
  }

  // STEP 7 — approved + released
  return (
    <div className="min-h-full bg-ink-800 pb-6">
      <AppHeader title="اكتمل" subtitle="صرف المبلغ" />
      <div className="space-y-4 p-4">
        <div className="flex flex-col items-center rounded-3xl border border-emerald-400/30 bg-emerald-500/15 p-6 text-center">
          <Wallet size={42} className="text-emerald-300" />
          <h3 className="mt-3 font-display text-xl font-extrabold text-white">تمّ الإصلاح وصرف المبلغ</h3>
          <p className="mt-2 font-body text-sm text-lav-200">اعتمد الإمام الإصلاح، فخُصم المبلغ المحجوز من المتبرّعين وصُرف للمورّد.</p>
        </div>
        <div>
          <div className="mb-2 font-display text-sm font-bold text-white">قبل وبعد الإصلاح</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative overflow-hidden rounded-2xl">
              <IssueImage categoryKey={BASE.categoryKey} className="aspect-[4/3] w-full" />
              <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-bold text-rose-100 backdrop-blur">قبل</span>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <IssueImage categoryKey={BASE.categoryKey} variant="fixed" className="aspect-[4/3] w-full" />
              <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/45 px-1.5 py-0.5 text-[10px] font-bold text-emerald-100 backdrop-blur">بعد</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-center">
            <div className="font-display text-lg font-black text-emerald-200 tnum">{sar(goal)}</div>
            <div className="font-body text-xs text-lav-300">صُرف للمورّد</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-3 text-center">
            <div className="font-display text-lg font-black text-white tnum">{BASE.pledges.length}</div>
            <div className="font-body text-xs text-lav-300">متبرّعون</div>
          </div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <div className="mb-2 font-display text-sm font-bold text-white">{STAGES[5].label} ✓</div>
          <LifecycleStepper status="approved" dense />
        </div>
      </div>
    </div>
  )
}
