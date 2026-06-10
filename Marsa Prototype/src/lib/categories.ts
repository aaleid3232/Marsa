import {
  Droplets,
  Snowflake,
  Lightbulb,
  DoorClosed,
  Layers,
  Fan,
  Wrench,
  Paintbrush,
  type LucideIcon,
} from 'lucide-react'

export interface Category {
  key: string
  label: string
  icon: LucideIcon
  /** tailwind gradient used for the photo placeholder */
  gradient: string
  tint: string
}

export const CATEGORIES: Record<string, Category> = {
  plumbing: {
    key: 'plumbing',
    label: 'سباكة وتسريب مياه',
    icon: Droplets,
    gradient: 'from-sky-500/70 to-azure-600/80',
    tint: 'text-sky-200',
  },
  ac: {
    key: 'ac',
    label: 'تكييف وتبريد',
    icon: Snowflake,
    gradient: 'from-teal-400/70 to-azure-500/80',
    tint: 'text-teal-200',
  },
  electrical: {
    key: 'electrical',
    label: 'كهرباء وإنارة',
    icon: Lightbulb,
    gradient: 'from-amber-400/70 to-orange-500/70',
    tint: 'text-amber-200',
  },
  doors: {
    key: 'doors',
    label: 'أبواب ونوافذ',
    icon: DoorClosed,
    gradient: 'from-indigo-400/70 to-ink-500/80',
    tint: 'text-indigo-200',
  },
  carpet: {
    key: 'carpet',
    label: 'فرش وسجاد',
    icon: Layers,
    gradient: 'from-rose-400/60 to-fuchsia-500/70',
    tint: 'text-rose-200',
  },
  ventilation: {
    key: 'ventilation',
    label: 'تهوية وشفط',
    icon: Fan,
    gradient: 'from-cyan-400/70 to-sky-600/80',
    tint: 'text-cyan-200',
  },
  paint: {
    key: 'paint',
    label: 'دهانات وترميم',
    icon: Paintbrush,
    gradient: 'from-emerald-400/60 to-teal-600/70',
    tint: 'text-emerald-200',
  },
  other: {
    key: 'other',
    label: 'صيانة عامة',
    icon: Wrench,
    gradient: 'from-slate-400/60 to-ink-500/80',
    tint: 'text-slate-200',
  },
}

export const categoryOf = (key: string): Category => CATEGORIES[key] ?? CATEGORIES.other
