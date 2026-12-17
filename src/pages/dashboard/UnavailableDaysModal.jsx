import { useState } from 'react'
import { ChevronLeft, ChevronRight, AlertTriangle, X, Calendar } from 'lucide-react'
import { Button, Modal, cx } from '../../components/ui'
import { DEMO_TODAY, bookedCalls } from '../../lib/mockData'

const fmt = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

export default function UnavailableDaysModal({ blocked, onClose, onAdd }) {
  const [view, setView] = useState({ y: 2026, m: 9 }) // October 2026 (matches the designs)
  const [start, setStart] = useState(null)
  const [end, setEnd] = useState(null)
  const [note, setNote] = useState('')

  const lead = (new Date(view.y, view.m, 1).getDay() + 6) % 7 // Monday first
  const count = new Date(view.y, view.m + 1, 0).getDate()
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.y, view.m, i + 1))]
  const off = (d) => d < DEMO_TODAY || blocked.some((b) => d >= new Date(b.start) && d <= new Date(b.end))

  const pick = (d) => {
    if (!start || end) { setStart(d); setEnd(null) }
    else if (d < start) { setEnd(start); setStart(d) }
    else setEnd(d)
  }
  const lo = start, hi = end || start
  const inRange = (d) => lo && d >= lo && d <= hi
  const days = lo ? Math.round((hi - lo) / 86400000) + 1 : 0
  const conflicts = lo ? bookedCalls.filter((c) => c.date >= lo && c.date <= hi) : []
  const move = (n) => setView(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() } })

  return (
    <Modal width="max-w-md">
      <div className="flex justify-between">
        <div>
          <h3 className="text-sm font-semibold">Add unavailable days</h3>
          <p className="text-[11px] text-zinc-500">Pick the days you're not available. No one can book you on these days.</p>
        </div>
        <button onClick={onClose}><X size={14} className="text-zinc-400" /></button>
      </div>

      <div className="mt-4 rounded-xl border p-3">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <button onClick={() => move(-1)}><ChevronLeft size={14} /></button>
          {new Date(view.y, view.m).toLocaleString('en-US', { month: 'long', year: 'numeric' })}
          <button onClick={() => move(1)}><ChevronRight size={14} /></button>
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-[10px]">
          {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => <span key={d} className="text-zinc-400">{d}</span>)}
          {cells.map((d, i) =>
            d ? (
              <button key={i} disabled={off(d)} onClick={() => pick(d)}
                className={cx('mx-auto h-7 w-7 rounded-md text-[11px]',
                  off(d) ? 'text-zinc-300' : 'hover:bg-zinc-100',
                  inRange(d) && 'bg-zinc-200',
                  lo && (+d === +lo || +d === +hi) && 'bg-ink text-white hover:bg-ink')}>
                {d.getDate()}
              </button>
            ) : <span key={i} />
          )}
        </div>
        <p className="mt-2 text-[10px] text-zinc-400">Oct 15–18 is already unavailable (Travelling).</p>
      </div>

      {lo && (
        <p className="mt-3 flex items-center gap-2 rounded-lg bg-zinc-50 p-2.5 text-[11px]">
          <Calendar size={12} />{fmt(lo)}{+lo !== +hi && ` – ${fmt(hi)}`} · {days} day{days > 1 && 's'} unavailable
        </p>
      )}

      <p className="mb-1 mt-3 text-[11px] font-medium">Note for yourself (optional)</p>
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Goa shoot"
        className="h-9 w-full rounded-lg border px-3 text-xs outline-none focus:border-ink" />

      {conflicts.length > 0 && (
        <div className="mt-3 rounded-lg border border-orange-200 bg-orange-50 p-3 text-[11px]">
          <p className="mb-1 flex items-center gap-1.5 font-semibold text-orange-700"><AlertTriangle size={12} />{conflicts.length} booked call{conflicts.length > 1 && 's'} fall on these days</p>
          {conflicts.map((c) => <p key={c.name}><b>{c.name}</b> · {c.when}</p>)}
          <p className="mt-1 text-orange-700">These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.</p>
        </div>
      )}

      <div className="mt-4 flex justify-end gap-2">
        <Button variant="ghost" className="h-8 text-xs" onClick={onClose}>Cancel</Button>
        <Button className="h-8 text-xs" disabled={!lo} onClick={() => onAdd({ start: lo, end: hi, note: note || 'Unavailable' })}>Add unavailable days</Button>
      </div>
    </Modal>
  )
}