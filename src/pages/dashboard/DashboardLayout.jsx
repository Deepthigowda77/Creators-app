import { BarChart3, BookOpen, Briefcase, Calendar, ChevronDown, ChevronRight, Home, MessageCircle, Send, Wallet, Zap } from 'lucide-react'
import { cx } from '../../components/ui'

const groups = [
  { title: 'Overview', items: [['home', 'Home', Home], ['bookings', 'Bookings', Calendar], ['messages', 'Messages', MessageCircle], ['analytics', 'Analytics', BarChart3]] },
  { title: 'Main', items: [['brands', 'Brands & Work', Briefcase, 3], ['dm', 'DM Automation', Zap], ['posts', 'Scheduling Posts', Send]] },
  { title: 'More', items: [['wallet', 'Wallet & Earnings', Wallet], ['learn', 'Learn & Earn', BookOpen]] },
]

export default function DashboardLayout({ active = 'bookings', profile, onNav, children }) {
  const username = profile?.username || 'aanya'
  return (
    <div className="flex min-h-screen bg-white">
      <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-zinc-100 bg-[#f6f7fb] p-4">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold"><span className="h-5 w-5 rounded bg-ink" />Creators.app</div>
        <p className="mb-1.5 text-[10px] uppercase tracking-wide text-zinc-400">Your website</p>
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2 text-xs">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[9px] text-white">AK</span>
          <span className="flex-1 truncate">creators.app/{username}</span><ChevronRight size={14} className="text-zinc-400" />
        </div>
        {groups.map((g) => (
          <div key={g.title} className="mb-4">
            <p className="mb-1 px-2 text-[10px] uppercase tracking-wide text-zinc-400">{g.title}</p>
            {g.items.map(([id, label, Icon, badge]) => (
              <button key={id} onClick={() => onNav?.(id)}
                className={cx('flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-xs', active === id ? 'bg-white font-medium shadow-sm' : 'text-zinc-700 hover:bg-white/60')}>
                <Icon size={14} /> <span className="flex-1 text-left">{label}</span>
                {badge && <span className="rounded-full bg-red-500 px-1.5 text-[9px] text-white">{badge}</span>}
              </button>
            ))}
          </div>
        ))}
        <div className="mt-auto flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2 text-xs">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[9px] text-white">KD</span>
          <span className="flex-1 truncate leading-tight">Karina Dang<br /><span className="text-[10px] text-zinc-400">karinadang.design@gmail</span></span>
          <ChevronDown size={14} />
        </div>
      </aside>
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  )
}
