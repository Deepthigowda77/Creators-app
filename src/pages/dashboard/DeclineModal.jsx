import { useState } from 'react'
import { Check, Info, X } from 'lucide-react'
import { Button, Modal, cx } from '../../components/ui'

const REASONS = ["I'm not available then", "Not something I offer", 'Fully booked this week', 'Other']

export default function DeclineModal({ req, onCancel, onConfirm }) {
  const first = req.name.split(' ')[0]
  const [reason, setReason] = useState(REASONS[0])
  const [msg, setMsg] = useState('')
  const [sendLink, setSendLink] = useState(true)

  return (
    <Modal width="max-w-md">
      <div className="flex justify-between">
        <div>
          <h3 className="text-sm font-semibold">Decline {first}'s request?</h3>
          <p className="text-[11px] text-zinc-500">{req.when} · {req.type} · {req.mins} min · {req.price}</p>
        </div>
        <button onClick={onCancel}><X size={14} className="text-zinc-400" /></button>
      </div>

      <p className="mb-2 mt-4 text-[11px] font-medium">Reason</p>
      <div className="flex flex-wrap gap-2">
        {REASONS.map((r) => (
          <button key={r} onClick={() => setReason(r)}
            className={cx('rounded-full border px-3 py-1 text-[11px]', reason === r ? 'border-ink bg-ink text-white' : 'border-zinc-200')}>{r}</button>
        ))}
      </div>

      <p className="mb-1 mt-4 text-[11px] font-medium">Message for {first} <span className="font-normal text-zinc-400">(optional)</span></p>
      <p className="mb-1.5 text-[10px] text-zinc-500">{first} will see this. A short note on why helps.</p>
      <textarea value={msg} maxLength={300} onChange={(e) => setMsg(e.target.value)} rows={3}
        placeholder={`e.g. "So sorry ${first}, I'm travelling that day — would love to chat another time"`}
        className="w-full resize-none rounded-lg border border-zinc-900 p-2 text-xs outline-none" />
      <p className="text-right text-[10px] text-zinc-400">{msg.length} / 300</p>

      <label className="mt-2 flex items-start gap-2 text-xs">
        <button type="button" onClick={() => setSendLink(!sendLink)}
          className={cx('mt-0.5 flex h-4 w-4 items-center justify-center rounded border', sendLink ? 'border-ink bg-ink text-white' : 'border-zinc-300')}>
          {sendLink && <Check size={11} />}
        </button>
        <span>Send my booking link so {first} can pick another time<br /><span className="text-[10px] text-zinc-500">They'll see your open times for the next 30 days.</span></span>
      </label>

      <p className="mt-3 flex items-center gap-2 rounded-lg bg-zinc-50 p-2.5 text-[11px] text-zinc-600">
        <Info size={12} /> {first} gets her {req.price} back automatically. The slot opens up for others.
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="ghost" className="h-8 text-xs" onClick={onCancel}>Cancel</Button>
        <Button className="h-8 bg-red-500 text-xs hover:bg-red-600" onClick={() => onConfirm({ reason, msg, sendLink })}>Decline request</Button>
      </div>
    </Modal>
  )
}