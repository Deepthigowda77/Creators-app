import { ArrowUpRight, Settings2 } from 'lucide-react'
import { Button } from '../../components/ui'

export default function Bookings({ onSetup }) {
  return (
    <div className="mx-auto max-w-4xl p-10">
      <h1 className="text-2xl font-bold">Bookings</h1>
      <p className="mb-6 mt-1 text-sm text-zinc-500">Get booked for 1:1 calls by fans and brands.</p>

      <section className="relative grid overflow-hidden rounded-3xl bg-ink p-10 text-white md:grid-cols-2">
        <div className="relative z-10">
          <p className="text-[10px] uppercase tracking-widest text-zinc-400">Bookings · 1:1 calls</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight">Get paid for your time, and let brands come to you</h2>
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
          </p>
          <Button variant="ghost" className="mt-5 flex items-center gap-1.5" onClick={onSetup}>Set up bookings <ArrowUpRight size={14} /></Button>
          <p className="mt-2 text-[10px] text-zinc-500">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>
        <div className="relative z-10 flex items-center justify-center">
          <div className="w-64 rotate-3 rounded-xl bg-white p-3 text-ink shadow-xl">
            <p className="text-xs font-semibold">Priya Sharma <span className="float-right">₹1,500</span></p>
            <p className="mb-3 text-[10px] text-zinc-500">Video · 30 min · Thu 4:00 PM</p>
            <div className="grid grid-cols-2 gap-2">
              <span className="rounded-md border py-1.5 text-center text-xs">Decline</span>
              <span className="rounded-md bg-ink py-1.5 text-center text-xs text-white">Accept</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-zinc-200">
        <div className="flex justify-between border-b px-5 py-3 text-[10px] uppercase tracking-wide text-zinc-500">
          <span>Get started · 2 steps + 2 optional</span><span>0 of 2 done</span>
        </div>
        <div className="grid md:grid-cols-2 md:divide-x">
          <div className="p-5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 text-[10px]">1</span>
            <h3 className="mt-2 text-sm font-semibold">Set your hours & prices</h3>
            <p className="mb-3 mt-1 text-xs text-zinc-500">Pick when people can book you and what each call costs — all on one page.</p>
            <Button className="flex h-8 items-center gap-1.5 text-xs" onClick={onSetup}><Settings2 size={12} /> Set hours & prices</Button>
          </div>
          <div className="p-5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-100 text-[10px]">2</span>
            <h3 className="mt-2 text-sm font-semibold">Let AI take brand calls <span className="ml-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-normal">Optional</span></h3>
            <p className="mt-1 text-xs text-zinc-500">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
