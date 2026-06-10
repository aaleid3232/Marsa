import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Mosque, Offer, Problem, Role } from './types'
import { rankOffers } from '../lib/format'

// ---- Seed: mosques (distances drive the donor "nearest first" sort) ----
export const MOSQUES: Mosque[] = [
  { id: 'm1', name: 'مسجد النور', district: 'حي الياسمين', city: 'الرياض', distanceKm: 0.4 },
  { id: 'm2', name: 'جامع الملك خالد', district: 'حي العليا', city: 'الرياض', distanceKm: 1.2 },
  { id: 'm3', name: 'مسجد قباء', district: 'حي الورود', city: 'الرياض', distanceKm: 2.6 },
  { id: 'm4', name: 'مسجد الرحمة', district: 'حي النخيل', city: 'الرياض', distanceKm: 3.1 },
  { id: 'm5', name: 'جامع التقوى', district: 'حي الربيع', city: 'الرياض', distanceKm: 5.8 },
]

export const mosqueOf = (id: string): Mosque =>
  MOSQUES.find((m) => m.id === id) ?? MOSQUES[0]

let idSeq = 100
const nextId = (p: string) => `${p}${++idSeq}`

const offer = (
  vendorName: string,
  rating: number,
  jobsDone: number,
  price: number,
  etaDays: number,
): Offer => ({
  id: nextId('o'),
  vendorId: nextId('v'),
  vendorName,
  rating,
  jobsDone,
  price,
  etaDays,
})

function seedProblems(): Problem[] {
  // P1 — funding (donors can pledge), already has selected winning offer
  const p1Offers = rankOffers([
    offer('مؤسسة إتقان للصيانة', 4.8, 212, 1750, 3),
    offer('شركة البنيان', 4.5, 96, 1600, 5),
    offer('ورشة الإحسان', 4.2, 41, 1450, 6),
  ])
  const p1Winner = p1Offers[0]
  p1Winner.selected = true

  // P4 — completed, awaiting Imam fix-approval (fully funded)
  const p4Offers = rankOffers([offer('مؤسسة إتقان للصيانة', 4.8, 212, 900, 2)])
  p4Offers[0].selected = true

  // P7 — in_progress (vendor working), funded
  const p7Offers = rankOffers([offer('شركة البنيان', 4.5, 96, 1200, 4)])
  p7Offers[0].selected = true

  // P8 — approved & paid, the donor (أنت) contributed → shows the before/after result
  const p8Offers = rankOffers([offer('مؤسسة إتقان للصيانة', 4.8, 212, 1100, 3)])
  p8Offers[0].selected = true

  return [
    {
      id: 'p1',
      title: 'تسرّب مياه أسفل مغاسل الوضوء',
      description:
        'تجمّع مياه مستمر أسفل مغاسل الوضوء نتيجة تسريب في وصلة الصرف، مع تلف في البلاط المجاور وخطر الانزلاق على المصلّين.',
      categoryKey: 'plumbing',
      severity: 'high',
      status: 'funding',
      mosqueId: 'm1',
      reportedByName: 'عبدالله الأحمدي',
      createdAtLabel: 'قبل ٣ أيام',
      offers: p1Offers,
      selectedOfferId: p1Winner.id,
      fundingGoal: p1Winner.price,
      pledges: [
        { id: nextId('pl'), donorName: 'متبرّع', amount: 300, charged: false },
        { id: nextId('pl'), donorName: 'متبرّع', amount: 500, charged: false },
        { id: nextId('pl'), donorName: 'فيصل ا.', amount: 250, charged: false },
      ],
    },
    {
      id: 'p2',
      title: 'تعطّل مكيّف القسم الرئيسي للمصلّى',
      description:
        'توقّف وحدة التكييف المركزية في مصلّى الرجال عن التبريد، مع ارتفاع ملحوظ في الحرارة يؤثّر على المصلّين خلال صلاة الظهر والعصر.',
      categoryKey: 'ac',
      severity: 'urgent',
      status: 'bidding',
      mosqueId: 'm2',
      reportedByName: 'سعد القحطاني',
      createdAtLabel: 'قبل يومين',
      offers: rankOffers([
        offer('مؤسسة إتقان للصيانة', 4.8, 212, 3200, 2),
        offer('تكييف الراحة', 4.6, 130, 2950, 3),
      ]),
      pledges: [],
    },
    {
      id: 'p3',
      title: 'إنارة الممر الخارجي لا تعمل',
      description:
        'انطفاء كامل لإنارة الممر المؤدّي لباب النساء، ما يسبّب عتمة ليلية وصعوبة في الوصول الآمن، ويرجّح وجود خلل في لوحة الكهرباء.',
      categoryKey: 'electrical',
      severity: 'medium',
      status: 'pending_imam',
      mosqueId: 'm3',
      reportedByName: 'وليد المطيري',
      createdAtLabel: 'قبل ٥ ساعات',
      offers: [],
      pledges: [],
    },
    {
      id: 'p4',
      title: 'تشقّق وتلف في سجاد المصلّى',
      description:
        'تمزّق في سجاد الصف الأول لمصلّى الرجال نتيجة الاستخدام، مع أطراف مرتفعة قد تعيق السجود وتسبّب التعثّر.',
      categoryKey: 'carpet',
      severity: 'low',
      status: 'completed',
      mosqueId: 'm4',
      reportedByName: 'ماجد العتيبي',
      createdAtLabel: 'قبل ٨ أيام',
      offers: p4Offers,
      selectedOfferId: p4Offers[0].id,
      fundingGoal: p4Offers[0].price,
      pledges: [
        { id: nextId('pl'), donorName: 'متبرّع', amount: 400, charged: false },
        { id: nextId('pl'), donorName: 'نورة س.', amount: 500, charged: false },
      ],
    },
    {
      id: 'p5',
      title: 'باب مستودع المصحف لا يُغلق بإحكام',
      description:
        'تلف في مفصّلة باب مستودع حفظ المصاحف يمنع إغلاقه بإحكام، ما يعرّض المحتويات للغبار والرطوبة.',
      categoryKey: 'doors',
      severity: 'low',
      status: 'pending_imam',
      mosqueId: 'm5',
      reportedByName: 'إبراهيم الدوسري',
      createdAtLabel: 'قبل يوم',
      offers: [],
      pledges: [],
    },
    {
      id: 'p6',
      title: 'مياه متجمّعة قرب دورات المياه',
      description: 'بلاغ من مصلٍّ عن تجمّع مياه قرب مغاسل الوضوء.',
      categoryKey: 'plumbing',
      severity: 'medium',
      status: 'duplicate',
      mosqueId: 'm1',
      duplicateOfId: 'p1',
      reportedByName: 'خالد الشهري',
      createdAtLabel: 'قبل يومين',
      offers: [],
      pledges: [],
    },
    {
      id: 'p7',
      title: 'مروحة شفط دورة المياه معطّلة',
      description:
        'توقّف مروحة الشفط في دورات المياه ما تسبّب في تراكم الروائح وضعف التهوية في المنطقة.',
      categoryKey: 'ventilation',
      severity: 'medium',
      status: 'in_progress',
      mosqueId: 'm2',
      reportedByName: 'تركي الحربي',
      createdAtLabel: 'قبل ٦ أيام',
      offers: p7Offers,
      selectedOfferId: p7Offers[0].id,
      fundingGoal: p7Offers[0].price,
      pledges: [{ id: nextId('pl'), donorName: 'متبرّع', amount: 1200, charged: false }],
    },
    {
      id: 'p8',
      title: 'ترميم تشقّقات جدار المدخل الرئيسي',
      description:
        'تشقّقات وتقشّر في دهان جدار مدخل المسجد نتيجة الرطوبة، أثّرت على مظهر الواجهة وتحتاج معالجة وإعادة دهان.',
      categoryKey: 'paint',
      severity: 'medium',
      status: 'approved',
      mosqueId: 'm3',
      reportedByName: 'سعد القحطاني',
      createdAtLabel: 'قبل ١٢ يومًا',
      offers: p8Offers,
      selectedOfferId: p8Offers[0].id,
      fundingGoal: p8Offers[0].price,
      pledges: [
        { id: nextId('pl'), donorName: 'أنت', amount: 400, charged: true },
        { id: nextId('pl'), donorName: 'متبرّع', amount: 700, charged: true },
      ],
    },
  ]
}

interface Store {
  problems: Problem[]
  // reporter
  addReport: (p: {
    title: string
    description: string
    categoryKey: string
    severity: Problem['severity']
    mosqueId: string
  }) => string
  // imam
  imamConfirm: (id: string) => void
  imamDismiss: (id: string) => void
  imamSelectOffer: (id: string, offerId: string) => void
  imamApproveFix: (id: string) => void
  // vendor
  vendorBid: (id: string, o: Omit<Offer, 'id' | 'vendorId' | 'aiScore' | 'selected'>) => void
  vendorStart: (id: string) => void
  vendorComplete: (id: string) => void
  // donor
  pledge: (id: string, donorName: string, amount: number) => void
  // helpers
  get: (id: string) => Problem | undefined
  reset: () => void
}

const StoreCtx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [problems, setProblems] = useState<Problem[]>(seedProblems)

  const patch = useCallback((id: string, fn: (p: Problem) => Problem) => {
    setProblems((prev) => prev.map((p) => (p.id === id ? fn(p) : p)))
  }, [])

  const addReport: Store['addReport'] = useCallback((draft) => {
    const id = nextId('p')
    // fake AI dedup: a water/plumbing leak at مسجد النور matches existing p1
    const isDup =
      draft.categoryKey === 'plumbing' && draft.mosqueId === 'm1'
    setProblems((prev) => [
      {
        id,
        title: draft.title,
        description: draft.description,
        categoryKey: draft.categoryKey,
        severity: draft.severity,
        mosqueId: draft.mosqueId,
        status: isDup ? 'duplicate' : 'pending_imam',
        duplicateOfId: isDup ? 'p1' : undefined,
        reportedByName: 'أنت',
        createdAtLabel: 'الآن',
        offers: [],
        pledges: [],
      },
      ...prev,
    ])
    return id
  }, [])

  const imamConfirm = useCallback(
    (id: string) => patch(id, (p) => ({ ...p, status: 'bidding' })),
    [patch],
  )
  const imamDismiss = useCallback(
    (id: string) => patch(id, (p) => ({ ...p, status: 'duplicate' })),
    [patch],
  )
  const imamApproveFix = useCallback(
    (id: string) =>
      patch(id, (p) => ({
        ...p,
        status: 'approved',
        pledges: p.pledges.map((pl) => ({ ...pl, charged: true })),
      })),
    [patch],
  )

  const vendorBid: Store['vendorBid'] = useCallback(
    (id, o) =>
      patch(id, (p) => {
        const next: Offer = { ...o, id: nextId('o'), vendorId: nextId('v') }
        return { ...p, status: 'bidding', offers: rankOffers([...p.offers, next]) }
      }),
    [patch],
  )

  // The Imam picks an offer (AI has already sorted them best→worst).
  const imamSelectOffer = useCallback(
    (id: string, offerId: string) =>
      patch(id, (p) => {
        const ranked = rankOffers(p.offers)
        const chosen = ranked.find((o) => o.id === offerId)
        if (!chosen) return p
        return {
          ...p,
          offers: ranked.map((o) => ({ ...o, selected: o.id === offerId })),
          selectedOfferId: offerId,
          fundingGoal: chosen.price,
          status: 'funding',
        }
      }),
    [patch],
  )

  const vendorStart = useCallback(
    (id: string) => patch(id, (p) => ({ ...p, status: 'in_progress' })),
    [patch],
  )
  const vendorComplete = useCallback(
    (id: string) => patch(id, (p) => ({ ...p, status: 'completed' })),
    [patch],
  )

  const pledge: Store['pledge'] = useCallback(
    (id, donorName, amount) =>
      patch(id, (p) => ({
        ...p,
        pledges: [...p.pledges, { id: nextId('pl'), donorName, amount, charged: false }],
      })),
    [patch],
  )

  const get = useCallback((id: string) => problems.find((p) => p.id === id), [problems])
  const reset = useCallback(() => setProblems(seedProblems()), [])

  const value = useMemo<Store>(
    () => ({
      problems,
      addReport,
      imamConfirm,
      imamDismiss,
      imamSelectOffer,
      imamApproveFix,
      vendorBid,
      vendorStart,
      vendorComplete,
      pledge,
      get,
      reset,
    }),
    [
      problems,
      addReport,
      imamConfirm,
      imamDismiss,
      imamSelectOffer,
      imamApproveFix,
      vendorBid,
      vendorStart,
      vendorComplete,
      pledge,
      get,
      reset,
    ],
  )

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useStore(): Store {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
