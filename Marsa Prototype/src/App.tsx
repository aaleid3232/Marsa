import { useState, type ReactNode } from 'react'
import { RotateCcw, PlayCircle, Home } from 'lucide-react'
import { Logo } from './components/Logo'
import { Hub } from './screens/Hub'
import { Scenario } from './screens/Scenario'
import { RoleReporter } from './roles/RoleReporter'
import { RoleImam } from './roles/RoleImam'
import { RoleVendor } from './roles/RoleVendor'
import { RoleDonor } from './roles/RoleDonor'
import { PhoneFrame } from './components/PhoneFrame'
import { ROLES, roleMeta } from './lib/roles'
import { useStore } from './store/store'
import type { Role } from './store/types'

type View = { kind: 'hub' } | { kind: 'role'; role: Role } | { kind: 'scenario' }

const ROLE_APP: Record<Role, () => ReactNode> = {
  reporter: RoleReporter,
  imam: RoleImam,
  vendor: RoleVendor,
  donor: RoleDonor,
}

export default function App() {
  const [view, setView] = useState<View>({ kind: 'hub' })
  const { reset } = useStore()

  return (
    <div className="min-h-screen">
      {/* Top chrome */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-ink-900/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <button onClick={() => setView({ kind: 'hub' })} className="transition active:scale-95">
            <Logo size={34} tagline={false} />
          </button>

          {/* role switcher */}
          <nav className="hidden items-center gap-1 rounded-2xl border border-white/8 bg-white/[0.03] p-1 md:flex">
            <SwitchBtn active={view.kind === 'hub'} onClick={() => setView({ kind: 'hub' })}>
              <Home size={15} /> الرئيسية
            </SwitchBtn>
            {ROLES.map((r) => (
              <SwitchBtn
                key={r.key}
                active={view.kind === 'role' && view.role === r.key}
                onClick={() => setView({ kind: 'role', role: r.key })}
              >
                <r.icon size={15} className={r.accent} /> {r.short}
              </SwitchBtn>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setView({ kind: 'scenario' })}
              className="inline-flex items-center gap-2 rounded-xl bg-azure-500/90 px-3 py-2 font-display text-sm font-bold text-white transition hover:bg-azure-400"
            >
              <PlayCircle size={16} /> الجولة الإرشادية
            </button>
            <button
              onClick={reset}
              title="إعادة ضبط العرض"
              className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-lav-200 transition hover:bg-white/10"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </header>

      <main className="relative">
        {view.kind === 'hub' && (
          <Hub
            onOpenRole={(role) => setView({ kind: 'role', role })}
            onScenario={() => setView({ kind: 'scenario' })}
          />
        )}

        {view.kind === 'role' && <RoleStage role={view.role} />}

        {view.kind === 'scenario' && <Scenario onExit={() => setView({ kind: 'hub' })} />}
      </main>
    </div>
  )
}

function RoleStage({ role }: { role: Role }) {
  const meta = roleMeta(role)
  const RoleApp = ROLE_APP[role]
  return (
    <div className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-8 text-center">
        <div className={`mb-2 inline-flex items-center gap-2 font-display text-sm font-bold ${meta.accent}`}>
          <meta.icon size={16} /> رحلة {meta.name}
        </div>
        <p className="mx-auto max-w-xl font-body text-sm text-lav-300">{meta.tagline}</p>
      </div>
      <div className="flex justify-center">
        <PhoneFrame caption={`تطبيق ${meta.name}`} accent={meta.accent}>
          <RoleApp />
        </PhoneFrame>
      </div>
    </div>
  )
}

function SwitchBtn({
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
      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-display text-sm font-semibold transition ${
        active ? 'bg-white/12 text-white' : 'text-lav-300 hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}
