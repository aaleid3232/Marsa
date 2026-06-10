import { type ReactNode } from 'react'
import { Signal, Wifi, BatteryFull } from 'lucide-react'

interface PhoneFrameProps {
  children: ReactNode
  /** label shown under the device for the presenter */
  caption?: string
  accent?: string // tailwind text color for caption dot
}

/** A realistic phone shell. The app screens render inside the scrollable viewport. */
export function PhoneFrame({ children, caption, accent = 'text-azure-400' }: PhoneFrameProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-[760px] w-[372px] rounded-[3rem] bg-ink-900 p-[10px] shadow-phone ring-1 ring-white/10">
        {/* side buttons */}
        <div className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-full bg-white/15" />
        <div className="absolute -left-[3px] top-28 h-10 w-[3px] rounded-full bg-white/15" />
        <div className="absolute -left-[3px] top-44 h-16 w-[3px] rounded-full bg-white/15" />

        <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-ink-800">
          {/* status bar */}
          <div className="absolute inset-x-0 top-0 z-30 flex h-11 items-center justify-between px-7 pt-2 text-white">
            <span className="font-body text-sm font-bold tnum">9:41</span>
            <div className="pointer-events-none absolute left-1/2 top-2 h-6 w-28 -translate-x-1/2 rounded-full bg-ink-900" />
            <div className="flex items-center gap-1.5">
              <Signal size={15} />
              <Wifi size={15} />
              <BatteryFull size={17} />
            </div>
          </div>

          {/* scrollable app viewport */}
          <div className="no-scrollbar h-full overflow-y-auto pt-11">{children}</div>
        </div>
      </div>
      {caption && (
        <div className="flex items-center gap-2 font-display text-sm font-semibold text-lav-200">
          <span className={`h-2 w-2 rounded-full ${accent} bg-current`} />
          {caption}
        </div>
      )}
    </div>
  )
}
