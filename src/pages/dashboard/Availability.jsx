import { useEffect, useState } from 'react'
import { ArrowLeft, Calendar, Check, ExternalLink, Globe, IndianRupee, Plus, Shield, X } from 'lucide-react'
import { Button, Modal, cx } from '../../components/ui'
import { TIMES, toMin } from '../../lib/time'
import UnavailableDaysModal from './UnavailableDaysModal'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const slots = (...s) => s
const INITIAL = {
  week: {
    Monday: { on: true, slots: slots(['10:00 AM', '1:00 PM'], ['3:00 PM', '6:00 PM']) },
    Tuesday: { on: true, slots: slots(['10:00 AM', '1:00 PM'], ['2:00 PM', '6:00 PM']) },
    Wednesday: { on: true, slots: slots(['10:00 AM', '2:00 PM']) },
    Thursday: { on: true, slots: slots(['11:00 AM', '1:00 PM'], ['2:00 PM', '6:00 PM']) },
    Friday: { on: true, slots: slots(['10:00 AM', '4:00 PM']) },
    Saturday: { on: true, slots: slots(['11:00 AM', '2:00 PM']) },
    Sunday: { on: false, slots: slots(['10:00 AM', '1:00 PM']) },
  },
  rules: { gap: '15 min', notice: '24 hours', window: '30 days ahead' },
  blocked: [{ start: new Date(2026, 9, 15), end: new Date(2026, 9, 18), note: 'Travelling' }],
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)

function Select({ value, onChange, options, isDisabled, className }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={cx('cursor-pointer appearance-none bg-transparent text-xs outline-none', className)}>
      {options.map((o) => <option key={o} disabled={isDisabled?.(o)}>{o}</option>)}
    </select>
  )
}

function AddRow({ existing, draft, setDraft, onConfirm, onCancel }) {
  const taken = (t) => existing.some(([a, b]) => toMin(a) <= toMin(t) && toMin(t) < toMin(b))
  const valid = toMin(draft.to) > toMin(draft.from) &&
    !existing.some(([a, b]) => toMin(draft.from) < toMin(b) && toMin(draft.to) > toMin(a))
  return (
    <div className="flex w-full items-center gap-2">
      <span className="flex items-center gap-1 rounded-lg border border-ink px-2 py-1.5">
        <Select value={draft.from} options={TIMES} isDisabled={taken} onChange={(v) => setDraft({ ...draft, from: v })} />
        <span className="text-zinc-400">–</span>
        <Select value={draft.to} options={TIMES} isDisabled={(t) => toMin(t) <= toMin(draft.from)} onChange={(v) => setDraft({ ...draft, to: v })} />
      </span>
      <button disabled={!valid} onClick={onConfirm} className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-white disabled:bg-zinc-200"><Check size={12} /></button>
      <button onClick={onCancel} className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-500"><X size={12} /></button>
      {!valid && <span className="text-[10px] text-zinc-400">Times already in your hours are greyed out.</span>}
    </div>
  )
}

function CopyPopover({ day, week, onCancel, onApply }) {
  const others = DAYS.filter((d) => d !== day)
  const isSame = (d) => week[d].on && same(week[d].slots, week[day].slots)
  const sameDays = others.filter(isSame)
  const [picked, setPicked] = useState(others.filter((d) => week[d].on && !isSame(d)))
  const toggle = (d) => setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]))
  const label = picked.length === 1 ? `Copy to ${picked[0]}` : `Copy to ${picked.length} days`

  return (
    <div className="absolute right-0 top-full z-30 mt-1 w-64 rounded-xl border bg-white p-3 text-xs shadow-xl">
      <p className="font-semibold">Copy {day}'s hours to</p>
      <p className="mb-2 text-[10px] text-zinc-500">{week[day].slots.map((s) => s.join(' – ')).join(', ')}</p>
      {sameDays.length > 0 && (
        <p className="mb-2 rounded bg-zinc-100 p-2 text-[10px] text-zinc-600">
          {sameDays.map((d) => d.slice(0, 3)).join(', ')} already have these hours — nothing to copy there.
        </p>
      )}
      <div className="space-y-1.5">
        {others.map((d) => {
          const dup = isSame(d)
          const checked = dup || picked.includes(d)
          return (
            <label key={d} className={cx('flex items-center gap-2', dup && 'text-zinc-400')}>
              <button type="button" disabled={dup} onClick={() => toggle(d)}
                className={cx('flex h-4 w-4 items-center justify-center rounded border', checked ? (dup ? 'border-zinc-300 bg-zinc-300 text-white' : 'border-ink bg-ink text-white') : 'border-zinc-300')}>
                {checked && <Check size={10} />}
              </button>
              <span className="flex-1">{d}</span>
              {dup && <span className="text-[10px]">Same hours</span>}
              {!week[d].on && <span className="text-[10px] text-zinc-400">Turns it on</span>}
            </label>
          )
        })}
      </div>
      <p className="mt-2 text-[10px] text-zinc-400">Replaces the hours on the days you pick.</p>
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="ghost" className="h-8 text-xs" onClick={onCancel}>Cancel</Button>
        <Button className="h-8 text-xs" disabled={!picked.length} onClick={() => onApply(picked)}>{label}</Button>
      </div>
    </div>
  )
}

export default function Availability({ username = 'aanya', onBack, onSaved, registerGuard, notify }) {
  const [snap, setSnap] = useState(INITIAL)
  const [week, setWeek] = useState(INITIAL.week)
  const [rules, setRules] = useState(INITIAL.rules)
  const [blocked, setBlocked] = useState(INITIAL.blocked)
  const [tab, setTab] = useState('availability')
  const [saving, setSaving] = useState(false)
  const [adding, setAdding] = useState(null)
  const [copyFrom, setCopyFrom] = useState(null)
  const [pending, setPending] = useState(null) // { kind: 'leave' | 'tab', run }
  const [showBlock, setShowBlock] = useState(false)
  const [copied, setCopied] = useState(false)

  const dirty = !same({ week, rules, blocked }, snap)
  const link = `creator.link/${username}`

  // lets App ask "can I leave this page?" (sidebar clicks)
  useEffect(() => {
    registerGuard((proceed) => {
      if (!dirty) return false
      setPending({ kind: 'leave', run: proceed })
      return true
    })
    return () => registerGuard(null)
  }, [dirty])

  const edit = (fn) => setWeek((w) => fn(structuredClone(w)))

  const save = async () => {
    setSaving(true)
    await wait(800)
    setSnap({ week, rules, blocked })
    setSaving(false)
    notify({ text: 'Availability saved · Your booked calls stay as they are' })
    onSaved?.()
  }
  const discard = () => { setWeek(snap.week); setRules(snap.rules); setBlocked(snap.blocked) }

  const startAdd = (d) => {
    const last = week[d].slots.reduce((m, s) => Math.max(m, toMin(s[1])), 0)
    const idx = TIMES.findIndex((t) => toMin(t) >= last)
    setAdding({ day: d, from: TIMES[Math.min(idx + 2, TIMES.length - 3)], to: TIMES[Math.min(idx + 6, TIMES.length - 1)] })
  }
  const confirmAdd = () => {
    edit((w) => { w[adding.day].slots.push([adding.from, adding.to]); w[adding.day].slots.sort((a, b) => toMin(a[0]) - toMin(b[0])); return w })
    setAdding(null)
  }
  const applyCopy = (days) => {
    edit((w) => { days.forEach((d) => { w[d].on = true; w[d].slots = structuredClone(w[copyFrom].slots) }); return w })
    notify({ text: `Copied ${copyFrom}'s hours to ${days.length} day${days.length > 1 ? 's' : ''}` })
    setCopyFrom(null)
  }
  const switchTab = (t) => {
    if (t === tab) return
    if (dirty && tab === 'availability') setPending({ kind: 'tab', run: () => setTab(t) })
    else setTab(t)
  }
  const goBack = () => (dirty ? setPending({ kind: 'leave', run: onBack }) : onBack())

  const finish = async (doSave) => {
    const run = pending.run
    if (doSave) await save(); else discard()
    setPending(null)
    run()
  }

  return (
    <div className="mx-auto max-w-5xl p-8 pb-24">
      <button onClick={goBack} className="mb-4 flex items-center gap-1.5 text-xs text-zinc-500"><ArrowLeft size={12} /> Bookings</button>
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Availability & pricing</h1>
          <p className="mt-1 text-sm text-zinc-500">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-9 items-center gap-2 rounded-lg border px-3 text-xs"><Globe size={13} /> Asia/Kolkata (IST)</span>
          <Button className="h-9 text-xs" disabled={!dirty || saving} onClick={save}>{saving ? 'Saving…' : 'Save availability'}</Button>
        </div>
      </div>

      <div className="mb-5 inline-flex rounded-lg border p-0.5 text-xs">
        {[['availability', 'Availability', Calendar], ['pricing', 'Pricing', IndianRupee]].map(([id, label, Icon]) => (
          <button key={id} onClick={() => switchTab(id)}
            className={cx('flex items-center gap-1.5 rounded-md px-4 py-1.5', tab === id ? 'bg-ink text-white' : 'text-zinc-600')}><Icon size={12} />{label}</button>
        ))}
      </div>

      {tab === 'pricing' ? (
        <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-zinc-500">Pricing settings go here (not part of this assignment's screens).</div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          <section className="self-start rounded-2xl border border-zinc-200 p-5">
            <h2 className="text-sm font-semibold">Weekly hours</h2>
            <p className="mb-4 mt-1 text-xs text-zinc-500">Set when you're free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent's hours while it's on.</p>
            <div className="divide-y">
              {DAYS.map((d) => {
                const { on, slots: ss } = week[d]
                return (
                  <div key={d} className="relative flex items-start gap-3 py-3">
                    <button onClick={() => edit((w) => { w[d].on = !w[d].on; return w })}
                      className={cx('mt-1.5 flex h-4 w-4 items-center justify-center rounded border', on ? 'border-ink bg-ink text-white' : 'border-zinc-300')}>
                      {on && <Check size={11} />}
                    </button>
                    <span className={cx('mt-1.5 w-24 text-xs font-medium', !on && 'text-zinc-400')}>{d}</span>
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      {on ? (
                        <>
                          {ss.map(([from, to], i) => (
                            <span key={i} className="group relative flex items-center gap-1 rounded-lg border px-2 py-1.5">
                              <Select value={from} options={TIMES} onChange={(v) => edit((w) => { w[d].slots[i][0] = v; return w })} />–
                              <Select value={to} options={TIMES} onChange={(v) => edit((w) => { w[d].slots[i][1] = v; return w })} />
                              {ss.length > 1 && (
                                <button onClick={() => edit((w) => { w[d].slots.splice(i, 1); return w })}
                                  className="absolute -right-1.5 -top-1.5 hidden h-4 w-4 items-center justify-center rounded-full bg-zinc-800 text-white group-hover:flex"><X size={9} /></button>
                              )}
                            </span>
                          ))}
                          {ss.length < 3 && adding?.day !== d && (
                            <button onClick={() => startAdd(d)} className="flex h-7 w-7 items-center justify-center rounded-lg border"><Plus size={12} /></button>
                          )}
                          {adding?.day === d && (
                            <AddRow existing={ss} draft={adding} setDraft={(x) => setAdding({ ...x, day: d })} onConfirm={confirmAdd} onCancel={() => setAdding(null)} />
                          )}
                        </>
                      ) : <span className="mt-1.5 text-xs text-zinc-400">Unavailable</span>}
                    </div>
                    <button disabled={!on} onClick={() => setCopyFrom(copyFrom === d ? null : d)} className="mt-1.5 text-[11px] text-zinc-500 hover:text-ink disabled:opacity-30">Copy</button>
                    {copyFrom === d && <CopyPopover day={d} week={week} onCancel={() => setCopyFrom(null)} onApply={applyCopy} />}
                  </div>
                )
              })}
            </div>
            <p className="mt-3 flex gap-2 rounded-lg bg-zinc-50 p-3 text-[11px] text-zinc-500">
              <Shield size={13} className="shrink-0" /> Changes to your hours only apply to new bookings — calls already booked won't change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
            </p>
          </section>

          <div className="space-y-4">
            <section className="rounded-2xl border border-zinc-200 p-4">
              <h2 className="text-sm font-semibold">Unavailable days</h2>
              <p className="mb-3 mt-1 text-[11px] text-zinc-500">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
              {blocked.map((b, i) => {
                const s = new Date(b.start), e = new Date(b.end)
                return (
                  <div key={i} className="mb-3 flex items-center gap-3 rounded-lg bg-sand px-3 py-2">
                    <span className="text-center text-[9px] leading-tight text-zinc-500">{s.toLocaleString('en', { month: 'short' }).toUpperCase()}<br />
                      <b className="text-xs text-ink">{+s === +e ? s.getDate() : `${s.getDate()}–${e.getDate()}`}</b></span>
                    <span className="flex-1 text-xs"><b>{b.note}</b><br /><span className="text-zinc-500">Unavailable all day</span></span>
                    <button onClick={() => setBlocked(blocked.filter((_, j) => j !== i))}><X size={12} className="text-zinc-400" /></button>
                  </div>
                )
              })}
              <Button variant="ghost" className="h-9 w-full text-xs" onClick={() => setShowBlock(true)}>Add unavailable days</Button>
            </section>

            <section className="rounded-2xl border border-zinc-200 p-4">
              <h2 className="text-sm font-semibold">Booking rules</h2>
              <p className="mb-3 mt-1 text-[11px] text-zinc-500">Recommended settings — most creators keep these.</p>
              {[['gap', 'Break between calls', ['0 min', '10 min', '15 min', '30 min']],
                ['notice', 'Notice before a booking', ['2 hours', '12 hours', '24 hours', '48 hours']],
                ['window', 'Book up to', ['7 days ahead', '30 days ahead', '60 days ahead', '90 days ahead']]].map(([k, label, opts]) => (
                <div key={k} className="mb-2 flex items-center justify-between text-xs">
                  {label}
                  <Select value={rules[k]} options={opts} className="rounded-md border px-2 py-1" onChange={(v) => setRules({ ...rules, [k]: v })} />
                </div>
              ))}
              <button className="mt-1 text-[11px] font-medium" onClick={() => setRules(INITIAL.rules)}>Reset to recommended</button>
            </section>
          </div>
        </div>
      )}

      {/* floating booking-page pill */}
      <div className="fixed bottom-5 right-5 flex items-center gap-3 rounded-full border bg-white py-1.5 pl-4 pr-1.5 text-[10px] shadow-lg">
        <Globe size={14} />
        <span className="leading-tight text-zinc-500">Your booking page<br /><b className="text-xs text-ink">{link}</b></span>
        <Button variant="ghost" className="h-8 rounded-full px-3 text-xs"
          onClick={() => { navigator.clipboard?.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1500) }}>{copied ? 'Copied' : 'Copy'}</Button>
        <Button className="flex h-8 items-center gap-1 rounded-full px-3 text-xs"><ExternalLink size={12} /> Open</Button>
      </div>

      {showBlock && (
        <UnavailableDaysModal blocked={blocked} onClose={() => setShowBlock(false)}
          onAdd={(b) => { setBlocked([...blocked, b]); setShowBlock(false) }} />
      )}

      {pending && (
        <Modal width="max-w-xs">
          <h3 className="text-sm font-semibold">Save changes to availability?</h3>
          <p className="mb-4 mt-2 text-xs text-zinc-500">
            {pending.kind === 'tab'
              ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
              : "You changed your weekly hours. If you leave now, these changes won't be saved."}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" className="h-9 text-xs" onClick={() => finish(false)}>Discard</Button>
            <Button className="h-9 text-xs" disabled={saving} onClick={() => finish(true)}>{saving ? 'Saving…' : pending.kind === 'tab' ? 'Save availability' : 'Save and leave'}</Button>
          </div>
          <button className="mt-3 w-full text-center text-xs font-medium" onClick={() => setPending(null)}>
            {pending.kind === 'tab' ? 'Stay on Availability' : 'Keep editing'}
          </button>
        </Modal>
      )}
    </div>
  )
}