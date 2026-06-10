import { useEffect, useRef, useState } from 'react'
import { Sparkles, Loader2, CheckCircle2 } from 'lucide-react'

/** Full-screen "AI is thinking" sequence with checked-off steps. */
export function AiWorking({
  title,
  steps,
  interval = 480,
}: {
  title: string
  steps: string[]
  interval?: number
}) {
  const [done, setDone] = useState(0)
  const ref = useRef(0)
  useEffect(() => {
    const iv = setInterval(() => {
      ref.current = Math.min(steps.length, ref.current + 1)
      setDone(ref.current)
    }, interval)
    return () => clearInterval(iv)
  }, [interval, steps.length])

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-8 bg-ink-900 p-8">
      <div className="relative grid h-24 w-24 place-items-center">
        <span className="absolute inset-0 rounded-full bg-azure-500/20 animate-pulse-ring" />
        <span className="absolute inset-0 rounded-full bg-azure-500/10 animate-pulse-ring [animation-delay:0.6s]" />
        <div className="relative grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-azure-500 to-teal-500">
          <Sparkles size={32} className="text-white" />
        </div>
      </div>
      <div className="text-center">
        <h3 className="font-display text-lg font-extrabold text-white">{title}</h3>
        <div className="mt-4 space-y-2.5 text-right">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2.5 font-body text-sm">
              {i < done ? (
                <CheckCircle2 size={17} className="text-teal-300" />
              ) : (
                <Loader2 size={17} className="animate-spin text-azure-300" />
              )}
              <span className={i < done ? 'text-lav-100' : 'text-lav-400'}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
