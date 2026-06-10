import { ArrowLeft, Sparkles, Camera, Filter, Trophy, MapPin } from 'lucide-react'
import { MarsaMark } from '../components/Logo'
import { ROLES } from '../lib/roles'
import { LifecycleStepper } from '../components/Lifecycle'
import type { Role } from '../store/types'

export function Hub({
  onOpenRole,
  onScenario,
}: {
  onOpenRole: (r: Role) => void
  onScenario: () => void
}) {
  return (
    <div className="relative overflow-hidden">
      {/* atmospheric background */}
      <div className="pointer-events-none absolute inset-0 marsa-pattern opacity-[0.06]" />
      <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-azure-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-40 left-1/4 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Hero */}
        <section className="flex flex-col items-center pt-20 pb-16 text-center">
          <MarsaMark size={84} className="animate-float drop-shadow-[0_8px_30px_rgba(74,144,217,0.45)]" />
          <h1 className="mt-6 font-display text-6xl font-black tracking-tight text-white sm:text-7xl">
            مرسى
          </h1>
          <p className="mt-3 font-display text-lg font-bold text-lav-200">
            نحو نماذج مبتكرة لرعاية بيوت الرحمن
          </p>
          <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-lav-300">
            منصّة رقمية تُسهّل الإبلاغ عن مشاكل المساجد وإصلاحها — من بلاغ يلتقطه المُصلّي،
            إلى وصفٍ بالذكاء الاصطناعي، فاعتمادٍ من الإمام، فعروضٍ من المورّدين، وتبرّعٍ مجتمعيٍّ
            <span className="font-bold text-teal-200"> لا يُخصم إلا بعد إتمام الإصلاح</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={onScenario} className="btn-primary text-base">
              <Sparkles size={18} /> ابدأ الجولة الإرشادية الكاملة
            </button>
            <a href="#roles" className="btn-ghost text-base">
              تصفّح رحلة كل شريحة
              <ArrowLeft size={18} />
            </a>
          </div>
        </section>

        {/* AI strip */}
        <section className="mb-16 grid gap-4 sm:grid-cols-3">
          <AiCard
            icon={Camera}
            title="وصف ذكي للبلاغ"
            body="يحلّل صورة المشكلة ويكتب وصفًا دقيقًا وتصنيفًا ومستوى خطورة."
          />
          <AiCard
            icon={Filter}
            title="فلترة التكرار"
            body="يدمج البلاغات المكرّرة تلقائيًا فلا يرى الإمام نفس المشكلة مرّتين."
          />
          <AiCard
            icon={Trophy}
            title="ترتيب العروض"
            body="يرتّب عروض المورّدين من الأفضل إلى الأقل (سعرًا وتقييمًا) ليختار الإمام بثقة."
          />
        </section>

        {/* Roles */}
        <section id="roles" className="scroll-mt-24">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl font-extrabold text-white">اختر شريحة لعرض رحلتها</h2>
            <span className="hidden font-body text-sm text-lav-300 sm:block">أربع شرائح · مترابطة ببيانات واحدة</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r, i) => (
              <button
                key={r.key}
                onClick={() => onOpenRole(r.key)}
                style={{ animationDelay: `${i * 70}ms` }}
                className={`group animate-fade-up relative overflow-hidden rounded-3xl border border-white/8 bg-gradient-to-b ${r.glow} p-6 text-right transition hover:-translate-y-1 hover:border-white/20`}
              >
                <div className="pointer-events-none absolute inset-0 marsa-pattern opacity-[0.05]" />
                <div
                  className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-white/10 ring-1 ${r.ring}`}
                >
                  <r.icon size={26} className={r.accent} />
                </div>
                <h3 className="relative mt-4 font-display text-xl font-extrabold text-white">{r.name}</h3>
                <p className="relative mt-2 font-body text-sm leading-relaxed text-lav-300">{r.tagline}</p>
                <span className={`relative mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold ${r.accent}`}>
                  ادخل التطبيق
                  <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Lifecycle overview */}
        <section className="my-20 grid items-center gap-10 rounded-3xl border border-white/8 bg-white/[0.03] p-8 lg:grid-cols-2">
          <div>
            <div className="mb-2 inline-flex items-center gap-2">
              <MapPin size={16} className="text-teal-300" />
              <span className="font-display text-sm font-bold text-teal-200">رحلة المشكلة الواحدة</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white">
              من بلاغٍ على الهاتف… إلى مسجدٍ تمّ إصلاحه
            </h2>
            <p className="mt-4 font-body leading-relaxed text-lav-300">
              كل مشكلة تمرّ بست مراحل واضحة، يشترك فيها أربعة أطراف ويعمل الذكاء الاصطناعي في
              ثلاث منها. الجولة الإرشادية تأخذك خطوة بخطوة عبر مشكلةٍ حقيقية حتى صرف التبرّعات.
            </p>
            <button onClick={onScenario} className="btn-primary mt-6">
              <Sparkles size={18} /> شاهد الرحلة الكاملة
            </button>
          </div>
          <div className="rounded-2xl bg-ink-900/50 p-6">
            <LifecycleStepper status="funding" />
          </div>
        </section>

        <footer className="border-t border-white/8 py-8 text-center font-body text-sm text-lav-400">
          مرسى · منصّة العناية بالمساجد — نموذج تجريبي تفاعلي
        </footer>
      </div>
    </div>
  )
}

function AiCard({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Camera
  title: string
  body: string
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-azure-400/20 bg-gradient-to-b from-azure-500/10 to-transparent p-5">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-azure-500/15 px-2.5 py-1 text-xs font-bold text-teal-100 ring-1 ring-azure-400/30">
        <Sparkles size={13} className="text-teal-300" /> ذكاء مرسى
      </div>
      <div className="flex items-center gap-3">
        <Icon size={22} className="text-azure-300" />
        <h3 className="font-display text-lg font-bold text-white">{title}</h3>
      </div>
      <p className="mt-2 font-body text-sm leading-relaxed text-lav-300">{body}</p>
    </div>
  )
}
