import { Camera, ShieldCheck, Hammer, HeartHandshake, type LucideIcon } from 'lucide-react'
import type { Role } from '../store/types'

export interface RoleMeta {
  key: Role
  name: string
  short: string
  tagline: string
  icon: LucideIcon
  accent: string // text color
  ring: string // ring color
  glow: string // gradient
}

export const ROLES: RoleMeta[] = [
  {
    key: 'reporter',
    name: 'المُصلّي',
    short: 'المُبلّغ',
    tagline: 'يلتقط صورة المشكلة، والذكاء يصفها ويرسلها.',
    icon: Camera,
    accent: 'text-azure-300',
    ring: 'ring-azure-400/40',
    glow: 'from-azure-500/30 to-azure-700/10',
  },
  {
    key: 'imam',
    name: 'الإمام / المؤذّن',
    short: 'الإمام',
    tagline: 'يعتمد البلاغات الحقيقية ويعتمد الإصلاح بعد إتمامه.',
    icon: ShieldCheck,
    accent: 'text-gold-400',
    ring: 'ring-gold-500/40',
    glow: 'from-gold-500/25 to-amber-700/10',
  },
  {
    key: 'vendor',
    name: 'المورّد',
    short: 'مزوّد الخدمة',
    tagline: 'يقدّم عرض السعر، والذكاء يختار الأفضل سعرًا وتقييمًا.',
    icon: Hammer,
    accent: 'text-teal-300',
    ring: 'ring-teal-400/40',
    glow: 'from-teal-500/25 to-teal-700/10',
  },
  {
    key: 'donor',
    name: 'المُتبرّع',
    short: 'المتبرّع',
    tagline: 'يتصفّح المشاكل الأقرب ويتبرّع — والمبلغ محجوز حتى يكتمل الإصلاح.',
    icon: HeartHandshake,
    accent: 'text-rose-300',
    ring: 'ring-rose-400/40',
    glow: 'from-rose-500/25 to-fuchsia-700/10',
  },
]

export const roleMeta = (key: Role): RoleMeta => ROLES.find((r) => r.key === key)!
