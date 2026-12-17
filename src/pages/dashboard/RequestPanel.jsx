import { Calendar, IndianRupee, Video, X } from 'lucide-react'
import { Button } from '../../components/ui'

const Row = ({ icon: Icon, label, children }) => (
  <div className="flex gap-3 rounded-lg border border-zinc-100 p-3 text-xs">
    <Icon size={14} className="mt-0.5 text-zinc-500" />
    <div><p className="text-[10px] text-zinc-500">{label}</p>{children}</div>
  </div>
)

export default function RequestPanel({ req, onClose, onDecline, onAccept }) {
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30" onClick={onClose}>
      <aside className="flex h-full w-full max-w-sm flex-col bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-xs">{req.name[0]}</span>
          <div className="flex-1">
            <p className="text-sm font-semibold">{req.name}</p>
            <p className="text-[10px] text-zinc-500">{req.handle} · {req.since}</p>
            <div className="mt-1 flex gap-1.5 text-[9px]">
              <span className="rounded bg-zinc-100 px-1.5 py-0.5">{req.tag}</span>
              <span className="rounded bg-orange-50 px-1.5 py-0.5 text-orange-600">Respond in {req.expires}</span>
            </div>
          </div>
          <button onClick={onClose}><X size={14} className="text-zinc-400" /></button>
        </div>

        <div className="mt-5 space-y-2">
          <Row icon={Video} label="Call"><b>{req.type} call · {req.mins} min</b></Row>
          <Row icon={Calendar} label="When">
            <b>{req.when.replace(' · ', ' · ')} IST</b>
            {req.other && <p className="text-[10px] text-zinc-500">{req.other}</p>}
          </Row>
          <Row icon={IndianRupee} label="Payment">
            <b>{req.price} paid</b>
            <p className="text-[10px] text-zinc-500">Held safely until you accept. Refunded to {req.name.split(' ')[0]} automatically if you decline.</p>
          </Row>
          <div className="rounded-lg bg-zinc-50 p-3 text-xs">
            <p className="mb-1 text-[10px] text-zinc-500">Message from {req.name.split(' ')[0]}</p>
            “{req.message}”
          </div>
        </div>

        <div className="mt-auto flex justify-end gap-2 border-t pt-4">
          <Button variant="ghost" className="h-8 border-red-300 text-xs text-red-600" onClick={onDecline}>Decline</Button>
          <Button className="h-8 text-xs" onClick={onAccept}>Accept</Button>
        </div>
      </aside>
    </div>
  )
}