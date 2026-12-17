import { useState } from 'react'
import {
  Calendar, ChevronRight, Clock, Link2, Mic, MoreHorizontal, Phone, Radio, Settings2, Sparkles, TrendingUp, Video, Wallet,
} from 'lucide-react'
import { Button, Modal, cx } from '../../components/ui'
import RequestPanel from './RequestPanel'
import DeclineModal from './DeclineModal'

const Stat = ({ icon: Icon, label }) => (
  <div className="rounded-xl border border-zinc-200 p-3">
    <div className="rounded-lg bg-zinc-100 p-2.5">
      <p className="flex items-center gap-1.5 text-[10px] text-zinc-500"><Icon size={11} className="text-violet-500" />{label}</p>
      <p className="text-lg font-semibold">1,000</p>
    </div>
    <p className="mt-2 flex items-center gap-1 text-[10px] text-zinc-500"><TrendingUp size={11} className="text-emerald-600" /><span className="text-emerald-600">+12</span> from last week</p>
  </div>
)

function RequestCard({ r, onDetails, onDecline, onAccept }) {
  const TypeIcon = r.type === 'Video' ? Video : Phone
  return (
    <div className="rounded-xl border border-zinc-200 p-4">
      <div className="flex justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 text-[9px]">{r.name[0]}</span>
            {r.name} <span className="flex items-center gap-1 text-[10px] font-normal text-zinc-500"><TypeIcon size={10} />{r.type} · {r.mins} min</span>
          </p>
          <p className="ml-7 text-[10px] text-zinc-500">{r.handle} · {r.tag}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">{r.price}</p>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[9px] text-orange-600"><Clock size={9} />Respond in {r.expires}</span>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[11px]"><Calendar size={11} className="text-zinc-500" />{r.when}</p>
      {r.other && <p className="mt-1.5 inline-block rounded bg-zinc-50 px-2 py-1 text-[10px] text-zinc-600">{r.other}</p>}
      <div className="mt-3 flex items-center justify-between">
        <button onClick={onDetails} className="flex items-center text-[11px] text-zinc-600">View details <ChevronRight size={12} /></button>
        <div className="flex gap-2">
          <Button variant="ghost" className="h-8 px-3 text-xs" onClick={onDecline}>Decline</Button>
          <Button className="h-8 px-3 text-xs" onClick={onAccept}>Accept</Button>
        </div>
      </div>
    </div>
  )
}

function NextCall({ callState, onJoin }) {
  const live = callState === 'live'
  return (
    <div className="rounded-xl bg-ink p-4 text-white">
      <div className="flex justify-between text-[10px]">
        <span className="rounded bg-zinc-700 px-2 py-0.5">{live ? '● Live now' : 'Next call'}</span>
        <span className="text-zinc-400">{live ? 'Started 2 min ago' : callState === 'soon' ? 'in 9 min' : 'in 2h 15m'}</span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-700 text-xs">K</span>
        <div><p className="text-xs font-semibold">Kabir Singh</p><p className="text-[10px] text-zinc-400">Today · 4:00 PM · Video · 30 min</p></div>
      </div>
      {callState === 'idle' ? (
        <div className="mt-3 rounded-lg bg-zinc-700 py-2 text-center text-[11px] text-zinc-300">Opens at 3:50 PM</div>
      ) : (
        <button onClick={onJoin} className={cx('mt-3 w-full rounded-lg py-2 text-xs font-medium', live ? 'bg-red-500' : 'bg-white text-ink')}>
          {live ? 'Join now' : 'Join call'}
        </button>
      )}
      <p className="mt-2 text-[10px] text-zinc-400">
        {live ? 'Kabir is waiting for you.' : callState === 'soon' ? 'Check your camera and mic in the lobby before Kabir joins.' : 'You can join 10 minutes before the call.'}
      </p>
    </div>
  )
}

function UpcomingRow({ u, callState, onJoin }) {
  const live = u.today && callState === 'live'
  const soon = u.today && callState === 'soon'
  return (
    <div className="flex items-center gap-3 border-b p-3 last:border-0">
      <div className={cx('w-11 rounded-lg py-1 text-center', u.today ? 'bg-ink text-white' : 'bg-zinc-100')}>
        <p className="text-[8px]">{u.day}</p><p className="text-sm font-semibold leading-none">{u.date}</p>
      </div>
      <div className="flex-1">
        <p className="text-xs font-semibold">{u.name}</p>
        <p className="text-[10px] text-zinc-500">{u.meta}</p>
      </div>
      {u.today ? (
        live ? (<><span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] text-red-600">● Live</span>
          <Button className="h-8 bg-red-500 px-3 text-xs hover:bg-red-600" onClick={onJoin}>Join now</Button></>)
        : soon ? (<><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] text-emerald-700">Starts in 8 min</span>
          <Button className="h-8 px-3 text-xs" onClick={onJoin}>Join</Button></>)
        : <span className="flex items-center gap-1 text-[10px] text-zinc-500"><Clock size={10} />Starts in 2h 15m</span>
      ) : <Button variant="ghost" className="h-8 px-3 text-xs">Details</Button>}
      <MoreHorizontal size={14} className="text-zinc-400" />
    </div>
  )
}

export default function Bookings({ requests, setRequests, upcoming, setUpcoming, callState, toast, onManage }) {
  const [tab, setTab] = useState('Fans')
  const [panel, setPanel] = useState(null)
  const [declining, setDeclining] = useState(null)
  const [acted, setActed] = useState(false)
  const [confirmCancel, setConfirmCancel] = useState(false)
  const first = (r) => r.name.split(' ')[0]
  const joinCall = () => toast({ text: 'Opening call lobby…' })

  const decline = (r) => {
    setRequests((x) => x.filter((i) => i.id !== r.id))
    setDeclining(null); setPanel(null); setActed(true)
    toast({
      text: `Request declined · ${first(r)} is refunded ${r.price}`,
      action: { label: 'Undo', run: () => setRequests((x) => [...x, r].sort((a, b) => a.id - b.id)) },
    })
  }
  const accept = (r) => {
    setRequests((x) => x.filter((i) => i.id !== r.id))
    setUpcoming((u) => [...u, { id: 'u' + r.id, day: r.day, date: r.dateNum, name: r.name, meta: `${r.time} · ${r.type} · ${r.mins} min · ${r.price}` }])
    setPanel(null); setActed(true)
    toast({ text: `Accepted · ${first(r)} added to Upcoming` })
  }
  const cancelAll = () => {
    setUpcoming([]); setConfirmCancel(false)
    toast({ text: 'All upcoming calls cancelled · Everyone is refunded and notified' })
  }

  return (
    <div className="mx-auto max-w-5xl p-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Bookings</h1>
          <p className="mt-1 text-sm text-zinc-500">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" className="flex h-9 items-center gap-1.5 text-xs" onClick={onManage}><Settings2 size={12} />Manage availability & Pricing</Button>
          <Button className="flex h-9 items-center gap-1.5 text-xs"><Sparkles size={12} />Schedule a brand call</Button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-4 gap-3">
        <Stat icon={Radio} label="Total live streams" /><Stat icon={Video} label="Total video calls" />
        <Stat icon={Mic} label="Total audio calls" /><Stat icon={Calendar} label="Total bookings" />
      </div>

      <div className="mt-5 inline-flex rounded-lg border p-0.5 text-xs">
        {['Brands', 'Fans'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cx('rounded-md px-4 py-1.5', tab === t ? 'bg-ink text-white' : 'text-zinc-600')}>{t}</button>
        ))}
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_260px]">
        <div>
          <div className="mb-2 text-right text-[11px] text-zinc-500">Past calls ›</div>
          {tab === 'Brands' ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-xs text-zinc-500">No brand requests right now. Brands can book you from your booking link.</div>
          ) : (
            <>
              <p className="mb-2 flex justify-between text-[10px] uppercase tracking-wide text-zinc-500">
                <span>Needs your response <b className="ml-1 rounded-full bg-zinc-100 px-1.5">{requests.length}</b></span>
                <span className="normal-case">Unanswered requests expire after 48h, or 2h before the call</span>
              </p>
              <div className="space-y-3">
                {requests.length === 0 && <div className="rounded-xl border border-dashed p-6 text-center text-xs text-zinc-500">You're all caught up.</div>}
                {requests.map((r) => (
                  <RequestCard key={r.id} r={r} onDetails={() => setPanel(r)} onDecline={() => setDeclining(r)} onAccept={() => accept(r)} />
                ))}
              </div>
            </>
          )}

          <p className="mb-2 mt-6 text-[10px] uppercase tracking-wide text-zinc-500">Upcoming <b className="ml-1 rounded-full bg-zinc-100 px-1.5">{upcoming.length}</b></p>
          <div className="rounded-xl border border-zinc-200">
            {upcoming.length === 0 && <p className="p-6 text-center text-xs text-zinc-500">No upcoming calls.</p>}
            {upcoming.map((u) => <UpcomingRow key={u.id} u={u} callState={callState} onJoin={joinCall} />)}
          </div>
          {upcoming.length > 0 && (
            <div className="mt-5 text-center">
              <button onClick={() => setConfirmCancel(true)} className="rounded-lg bg-red-500 px-4 py-2 text-xs font-medium text-white hover:bg-red-600">Cancel all upcoming calls</button>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {acted && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border p-3 text-[10px] text-zinc-500">Needs your response<p className="text-xl font-semibold text-ink">{String(requests.length).padStart(2, '0')}</p></div>
                <div className="rounded-xl border p-3 text-[10px] text-zinc-500">Upcoming this week<p className="text-xl font-semibold text-ink">{String(upcoming.length).padStart(2, '0')}</p></div>
              </div>
              <div className="rounded-xl border p-3 text-[10px] text-zinc-500"><Wallet size={12} className="mb-1" />Earned from calls · Oct<p className="text-xl font-semibold text-ink">₹24,300</p>+18% vs September</div>
            </>
          )}
          <NextCall callState={callState} onJoin={joinCall} />
          <div className="flex items-center justify-between rounded-xl border p-3 text-[11px]">
            <span className="flex items-center gap-2"><Sparkles size={12} />Your AI agent spoke with 2 brands — Zomato and Lenskart</span>
            <button className="shrink-0 font-medium">View all ›</button>
          </div>
          <div className="rounded-xl border p-3 text-[11px]">
            <p className="font-semibold">Your booking link</p>
            <p className="mb-2 mt-1 text-[10px] text-zinc-500">One link for everyone — bio, stories, emails, media kit.</p>
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-2 py-1.5">
              <span className="flex items-center gap-1"><Link2 size={11} />creator.link/aisha</span>
              <button className="rounded border bg-white px-2 py-0.5" onClick={() => navigator.clipboard?.writeText('creator.link/aisha')}>Copy</button>
            </div>
          </div>
        </div>
      </div>

      {panel && <RequestPanel req={panel} onClose={() => setPanel(null)} onDecline={() => setDeclining(panel)} onAccept={() => accept(panel)} />}
      {declining && <DeclineModal req={declining} onCancel={() => setDeclining(null)} onConfirm={() => decline(declining)} />}
      {confirmCancel && (
        <Modal width="max-w-sm">
          <h3 className="text-sm font-semibold">Cancel all upcoming calls?</h3>
          <p className="mb-4 mt-2 text-xs text-zinc-500">Everyone is refunded in full and notified. This can't be undone.</p>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" className="h-8 text-xs" onClick={() => setConfirmCancel(false)}>Keep calls</Button>
            <Button className="h-8 bg-red-500 text-xs hover:bg-red-600" onClick={cancelAll}>Cancel all calls</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}