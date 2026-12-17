import { useEffect } from 'react'
import { Check, Video, X } from 'lucide-react'
import { Button } from './ui'

// Green toast at the bottom (saved, declined + Undo, etc.)
export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [toast])
  if (!toast) return null
  return (
    <div className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs text-white shadow-lg">
      <Check size={14} /> {toast.text}
      {toast.action && (
        <button className="ml-2 font-semibold underline" onClick={() => { toast.action.run(); onClose() }}>
          {toast.action.label}
        </button>
      )}
    </div>
  )
}

// Call notification shown on ANY dashboard page: state = 'soon' (10 min before) | 'live'
export function CallNotice({ state, onDismiss, onRemind, onJoin }) {
  const live = state === 'live'
  return (
    <div className="fixed right-6 top-6 z-[60] w-72 rounded-xl border border-zinc-100 bg-white p-3 shadow-xl">
      <div className="flex gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs">K</span>
        <div className="flex-1">
          <p className={`text-[9px] font-semibold uppercase ${live ? 'text-red-600' : 'text-zinc-500'}`}>
            {live ? '● Live now' : 'Starts in 10 min'}
          </p>
          <p className="text-xs font-semibold">{live ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}</p>
          <p className="text-[10px] text-zinc-500">Kabir Singh · Video · 30 min</p>
        </div>
        <button onClick={onDismiss} className="self-start text-zinc-400"><X size={12} /></button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button variant="ghost" className="h-8 text-[11px]" onClick={live ? onDismiss : onRemind}>
          {live ? 'Dismiss' : 'Remind me in 5 min'}
        </Button>
        <Button className={`flex h-8 items-center justify-center gap-1 text-[11px] ${live ? 'bg-red-500 hover:bg-red-600' : ''}`} onClick={onJoin}>
          <Video size={12} /> {live ? 'Join now' : 'Open lobby'}
        </Button>
      </div>
    </div>
  )
}