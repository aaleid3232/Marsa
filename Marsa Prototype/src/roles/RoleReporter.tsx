import { useEffect, useState, type ReactNode } from 'react'
import {
  Camera,
  Image as ImageIcon,
  CheckCircle2,
  GitMerge,
  Send,
  RefreshCw,
} from 'lucide-react'
import { AppHeader, AiPill, ProblemRow, SectionTitle, MosqueLine } from '../components/ui'
import { AiWorking } from '../components/AiWorking'
import { IssueImage } from '../components/IssueImage'
import { LifecycleStepper } from '../components/Lifecycle'
import { CATEGORIES } from '../lib/categories'
import { SEVERITY } from '../lib/format'
import { MOSQUES, useStore } from '../store/store'
import type { Severity } from '../store/types'

type RView = 'home' | 'capture' | 'analyzing' | 'describe' | 'checking' | 'result'

interface Sample {
  thumb: string // gradient
  categoryKey: string
  title: string
  description: string
  severity: Severity
  mosqueId: string
  label: string
}

const SAMPLES: Sample[] = [
  {
    thumb: 'from-sky-500 to-azure-700',
    categoryKey: 'plumbing',
    title: 'تسرّب مياه أسفل مغسلة الوضوء',
    description:
      'يظهر في الصورة تجمّع مياه أسفل مغسلة الوضوء نتيجة تسريب في وصلة الصرف، مع آثار رطوبة على البلاط المجاور وخطر انزلاق على المصلّين.',
    severity: 'high',
    mosqueId: 'm1',
    label: 'تسريب مياه',
  },
  {
    thumb: 'from-teal-400 to-azure-600',
    categoryKey: 'ac',
    title: 'تعطّل مكيّف مصلّى النساء',
    description:
      'تشير الصورة إلى وحدة تكييف متوقّفة في مصلّى النساء مع عدم خروج هواء بارد، ما يرفع درجة الحرارة بشكل ملحوظ.',
    severity: 'urgent',
    mosqueId: 'm3',
    label: 'مكيّف معطّل',
  },
  {
    thumb: 'from-amber-400 to-orange-600',
    categoryKey: 'electrical',
    title: 'انطفاء إنارة دورات المياه',
    description:
      'تُظهر الصورة عتمة في دورات المياه نتيجة تلف عدد من المصابيح، ما يستدعي فحص لوحة الكهرباء واستبدال الإنارة.',
    severity: 'medium',
    mosqueId: 'm4',
    label: 'إنارة لا تعمل',
  },
]

export function RoleReporter() {
  const { problems, addReport, get } = useStore()
  const [view, setView] = useState<RView>('home')
  const [sample, setSample] = useState<Sample | null>(null)

  // editable draft
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [cat, setCat] = useState('plumbing')
  const [sev, setSev] = useState<Severity>('medium')
  const [mosqueId, setMosqueId] = useState('m1')
  const [resultId, setResultId] = useState<string | null>(null)

  const myReports = problems.filter((p) => p.reportedByName === 'أنت')
  const nearby = [...problems]
    .filter((p) => p.status !== 'duplicate' && p.reportedByName !== 'أنت')
    .slice(0, 3)

  function pickSample(s: Sample) {
    setSample(s)
    setView('analyzing')
  }

  // analyzing → fill the AI draft then go to describe
  useEffect(() => {
    if (view !== 'analyzing' || !sample) return
    const t = setTimeout(() => {
      setTitle(sample.title)
      setDesc(sample.description)
      setCat(sample.categoryKey)
      setSev(sample.severity)
      setMosqueId(sample.mosqueId)
      setView('describe')
    }, 1900)
    return () => clearTimeout(t)
  }, [view, sample])

  // checking (dedup) → submit
  useEffect(() => {
    if (view !== 'checking') return
    const t = setTimeout(() => {
      const id = addReport({ title, description: desc, categoryKey: cat, severity: sev, mosqueId })
      setResultId(id)
      setView('result')
    }, 1700)
    return () => clearTimeout(t)
  }, [view])

  // ---------- HOME ----------
  if (view === 'home') {
    return (
      <div className="min-h-full bg-ink-800 pb-8">
        <AppHeader title="مرسى" subtitle="بلاغات حيّك" />
        <div className="space-y-6 p-4">
          <button
            onClick={() => setView('capture')}
            className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-azure-500 to-azure-700 p-6 text-right transition active:scale-[0.98]"
          >
            <div className="absolute inset-0 marsa-pattern opacity-10" />
            <div className="relative flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20">
                <Camera size={28} className="text-white" />
              </div>
              <div>
                <div className="font-display text-xl font-extrabold text-white">بلّغ عن مشكلة</div>
                <div className="font-body text-sm text-white/85">صوّر المشكلة ودع الذكاء يصفها</div>
              </div>
            </div>
          </button>

          {myReports.length > 0 && (
            <div className="space-y-3">
              <SectionTitle hint={`${myReports.length} بلاغ`}>بلاغاتي</SectionTitle>
              {myReports.map((p) => (
                <ProblemRow
                  key={p.id}
                  problem={p}
                  trailing={
                    <span className="shrink-0 text-[10px] font-bold text-lav-300">
                      {p.status === 'duplicate' ? 'مُدمج' : 'مُرسل'}
                    </span>
                  }
                />
              ))}
            </div>
          )}

          <div className="space-y-3">
            <SectionTitle hint="الأقرب إليك">آخر بلاغات الحيّ</SectionTitle>
            {nearby.map((p) => (
              <ProblemRow key={p.id} problem={p} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ---------- CAPTURE ----------
  if (view === 'capture') {
    return (
      <div className="min-h-full bg-ink-900">
        <AppHeader title="التقاط صورة" onBack={() => setView('home')} />
        <div className="p-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 bg-black">
            <div className="absolute inset-0 marsa-pattern opacity-10" />
            {/* viewfinder frame */}
            <div className="absolute inset-6 rounded-2xl border-2 border-white/30" />
            <div className="absolute inset-x-0 top-1/2 flex flex-col items-center gap-1 text-center">
              <Camera size={40} className="text-white/50" />
              <p className="font-body text-sm text-white/60">وجّه الكاميرا نحو المشكلة</p>
            </div>
          </div>

          <p className="mt-5 text-center font-body text-sm text-lav-300">
            للعرض التجريبي — اختر صورة جاهزة:
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                onClick={() => pickSample(s)}
                className="group overflow-hidden rounded-2xl border border-white/10 transition active:scale-95"
              >
                <div className="aspect-square">
                  <IssueImage categoryKey={s.categoryKey} className="h-full w-full" />
                </div>
                <div className="bg-white/5 py-1.5 text-center font-body text-[11px] font-bold text-lav-100">
                  {s.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ---------- ANALYZING ----------
  if (view === 'analyzing') {
    return (
      <AiWorking
        title="يحلّل ذكاء مرسى الصورة…"
        steps={['التعرّف على نوع المشكلة', 'تقدير مستوى الخطورة', 'صياغة وصف دقيق']}
      />
    )
  }

  // ---------- DESCRIBE (editable AI draft) ----------
  if (view === 'describe') {
    return (
      <div className="flex min-h-full flex-col bg-ink-800">
        <AppHeader title="وصف المشكلة" subtitle="من إنشاء الذكاء — عدّله إن لزم" onBack={() => setView('capture')} />
        <div className="flex-1 space-y-5 p-4">
          <div className="aspect-video overflow-hidden rounded-2xl">
            <IssueImage categoryKey={cat} className="h-full w-full" />
          </div>

          <Field label="عنوان المشكلة">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-display font-bold text-white outline-none focus:border-azure-400"
            />
          </Field>

          <Field label="التصنيف">
            <div className="flex flex-wrap gap-2">
              {Object.values(CATEGORIES).map((c) => (
                <Chip key={c.key} active={cat === c.key} onClick={() => setCat(c.key)}>
                  <c.icon size={13} /> {c.label}
                </Chip>
              ))}
            </div>
          </Field>

          <Field label="مستوى الخطورة">
            <div className="flex gap-2">
              {(Object.keys(SEVERITY) as Severity[]).map((s) => (
                <Chip key={s} active={sev === s} onClick={() => setSev(s)}>
                  <span className={`h-1.5 w-1.5 rounded-full ${SEVERITY[s].dot}`} /> {SEVERITY[s].label}
                </Chip>
              ))}
            </div>
          </Field>

          <Field label="الوصف">
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-body text-sm leading-relaxed text-lav-100 outline-none focus:border-azure-400"
            />
          </Field>

          <Field label="المسجد">
            <select
              value={mosqueId}
              onChange={(e) => setMosqueId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-body text-sm text-lav-100 outline-none focus:border-azure-400"
            >
              {MOSQUES.map((m) => (
                <option key={m.id} value={m.id} className="bg-ink-800">
                  {m.name} — {m.district}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="sticky bottom-0 z-20 border-t border-white/10 bg-ink-900/95 p-4 backdrop-blur-xl">
          <button onClick={() => setView('checking')} className="btn-primary w-full">
            <Send size={18} /> إرسال البلاغ
          </button>
        </div>
      </div>
    )
  }

  // ---------- CHECKING (dedup) ----------
  if (view === 'checking') {
    return (
      <AiWorking
        title="يفحص ذكاء مرسى التكرار…"
        steps={['مقارنة بالبلاغات السابقة', 'حساب درجة التشابه', 'منع تكرار العرض على الإمام']}
      />
    )
  }

  // ---------- RESULT ----------
  const result = resultId ? get(resultId) : undefined
  const isDup = result?.status === 'duplicate'
  return (
    <div className="min-h-full bg-ink-800 pb-8">
      <AppHeader title="تمّ الإرسال" />
      <div className="space-y-5 p-4">
        <div
          className={`flex flex-col items-center rounded-3xl border p-6 text-center ${
            isDup ? 'border-amber-400/30 bg-amber-400/10' : 'border-teal-400/30 bg-teal-400/10'
          }`}
        >
          {isDup ? (
            <GitMerge size={42} className="text-amber-300" />
          ) : (
            <CheckCircle2 size={42} className="text-teal-300" />
          )}
          <h3 className="mt-3 font-display text-xl font-extrabold text-white">
            {isDup ? 'تمّ دمج بلاغك مع بلاغ قائم' : 'تمّ إرسال بلاغك للإمام'}
          </h3>
          <p className="mt-2 font-body text-sm text-lav-200">
            {isDup ? (
              <>اكتشف الذكاء أن المشكلة سبق الإبلاغ عنها، فدمجها لتفادي التكرار على الإمام.</>
            ) : (
              <>سيراجع الإمام بلاغك ويعتمده، ثم تبدأ رحلة الإصلاح.</>
            )}
          </p>
          <div className="mt-3">
            <AiPill>{isDup ? 'فلترة التكرار' : 'بلاغ فريد'}</AiPill>
          </div>
        </div>

        {result && (
          <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
            <div className="font-display font-bold text-white">{result.title}</div>
            <div className="mt-1">
              <MosqueLine problem={result} />
            </div>
            {!isDup && (
              <div className="mt-4 border-t border-white/8 pt-4">
                <div className="mb-3 font-display text-sm font-bold text-lav-200">تتبّع الحالة</div>
                <LifecycleStepper status={result.status} dense />
              </div>
            )}
          </div>
        )}

        <button
          onClick={() => {
            setView('home')
            setSample(null)
            setResultId(null)
          }}
          className="btn-ghost w-full"
        >
          <RefreshCw size={16} /> العودة للرئيسية
        </button>
      </div>
    </div>
  )
}

// ---- small local pieces ----
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="font-display text-sm font-bold text-lav-100">{label}</span>
        <AiPill>الذكاء</AiPill>
      </div>
      {children}
    </div>
  )
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-body text-xs font-bold transition ${
        active ? 'bg-azure-500 text-white' : 'bg-white/5 text-lav-300 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  )
}
