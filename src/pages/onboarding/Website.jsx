import { useEffect, useState } from 'react'
import { Image as ImageIcon, Link2, CreditCard } from 'lucide-react'
import { Button, cx } from '../../components/ui'

const COLORS = [
  { name: 'Purple', rgb: '91 51 255', hex: '#5b33ff' },
  { name: 'Charcoal', rgb: '24 24 27', hex: '#18181b' },
  { name: 'Orange', rgb: '249 92 12', hex: '#f95c0c' },
  { name: 'Red', rgb: '230 36 36', hex: '#e62424' },
]
const FONTS = ['Geist', 'Figtree', 'DM Sans', 'Urbanist']

export default function Website({ profile, onContinue }) {
  const [color, setColor] = useState(COLORS[0])
  const [font, setFont] = useState('Geist')

  // apply theme to the whole app via CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--brand', color.rgb)
    document.documentElement.style.setProperty('--font', `'${font}'`)
  }, [color, font])

  const name = profile ? `${profile.first} ${profile.last}` : 'Maya Chen'

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-center text-2xl font-bold">Here's your website</h1>
      <p className="mb-8 mt-1 text-center text-xs text-zinc-500">Preview and customize the look — you can always change this later.</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Browser preview */}
        <div className="overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-2 bg-zinc-100 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-zinc-300" /><span className="h-2 w-2 rounded-full bg-zinc-300" /><span className="h-2 w-2 rounded-full bg-zinc-300" />
            <span className="ml-2 rounded-full bg-white px-3 py-0.5 text-[10px] text-zinc-500">creators.app/{profile?.username || 'aanya'}</span>
          </div>
          <div className="flex items-center justify-between border-b px-4 py-2 text-[10px]">
            <div className="flex gap-3 font-medium"><span className="border-b border-ink">Home</span><span className="text-zinc-500">Exclusive</span></div>
            <div className="flex items-center gap-3"><span>Log In</span><span className="rounded bg-brand px-3 py-1 text-white">Join</span></div>
          </div>
          <div className="grid grid-cols-[170px_1fr_150px] gap-4 bg-white p-5">
            <div>
              <div className="h-36 rounded-lg bg-gradient-to-b from-orange-200 to-zinc-700" />
              <div className="-mt-6 flex justify-center">
                {profile?.photo
                  ? <img src={profile.photo} className="h-12 w-12 rounded-full border-2 border-brand object-cover" />
                  : <div className="h-12 w-12 rounded-full border-2 border-brand bg-zinc-300" />}
              </div>
              <p className="mt-1 text-center text-xs font-semibold">{name}</p>
              <p className="mt-1 text-center text-[9px] text-zinc-500">Yoga teacher & wellness coach. Slow living advocate.</p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <span className="rounded bg-brand py-1 text-center text-[9px] text-white">Send Enquiry</span>
                <span className="rounded border py-1 text-center text-[9px]">Connect</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex gap-1.5 text-[9px]">
                {['All', 'Members Only', 'Public'].map((t, i) => (
                  <span key={t} className={cx('rounded-full px-2 py-0.5', i === 0 ? 'bg-ink text-white' : 'bg-zinc-100')}>{t}</span>
                ))}
              </div>
              <div className="flex h-36 items-center justify-center rounded bg-zinc-200 text-zinc-400"><ImageIcon size={16} /></div>
              <p className="text-[10px]">Sunday market haul + what's in my studio bag this week</p>
              <div className="flex h-24 items-center justify-center rounded bg-zinc-200 text-zinc-400"><ImageIcon size={16} /></div>
            </div>
            <div className="space-y-3">
              <div className="rounded-lg bg-gradient-to-br from-brand to-ink p-3 text-[10px] text-white">Live Q&A: Building a Slow Morning Routine</div>
              {[['Community', '₹199'], ['Inner Circle', '₹599']].map(([t, p]) => (
                <div key={t} className="rounded-lg bg-zinc-100 p-2 text-[10px]">
                  <p className="font-semibold">{t}</p><p className="font-semibold">{p}</p>
                  <span className="mt-1 block rounded bg-brand py-1 text-center text-white">Subscribe</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customize panel */}
        <div className="space-y-4">
          <div className="rounded-xl border border-zinc-200 p-5">
            <h2 className="font-semibold">Make it yours</h2>
            <p className="mb-4 mt-1 text-xs text-zinc-500">Pick a look for your site. You can change this anytime.</p>
            <p className="mb-2 text-xs font-medium">Color</p>
            <div className="mb-5 flex gap-3">
              {COLORS.map((c) => (
                <button key={c.name} onClick={() => setColor(c)} className="text-center text-[10px] text-zinc-500">
                  <span className={cx('mx-auto mb-1 block h-8 w-8 rounded-full ring-offset-2', color.name === c.name && 'ring-2 ring-ink')} style={{ background: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
            <p className="mb-2 text-xs font-medium">Font</p>
            <div className="space-y-2">
              {FONTS.map((f) => (
                <button key={f} onClick={() => setFont(f)} style={{ fontFamily: f }}
                  className={cx('flex h-9 w-full items-center gap-3 rounded-lg bg-sand px-3 text-xs', font === f && 'ring-1 ring-ink')}>
                  <span className="text-sm">Aa</span>{f}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3 rounded-xl border border-zinc-200 p-4 text-xs text-zinc-600">
            <p className="flex items-center gap-2"><ImageIcon size={14} />Post exclusive content for your subscribers</p>
            <p className="flex items-center gap-2"><CreditCard size={14} />Sell memberships & one-off unlocks</p>
            <p className="flex items-center gap-2"><Link2 size={14} />Replace every other bio link with this one</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button variant="brand" onClick={onContinue}>Complete Building the Website</Button>
        <Button variant="ghost" onClick={onContinue}>Skip to Dashboard</Button>
      </div>
    </div>
  )
}
